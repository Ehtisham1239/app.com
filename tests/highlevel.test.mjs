import assert from "node:assert/strict";
import test from "node:test";
import { enabledHighLevelConfig, highLevelConfig, syncHighLevelAdmission, upsertHighLevelContact, crmFailureDetail } from "../src/lib/server/highlevel.js";

const config = { token: "test-token", locationId: "test-location" };
const contact = { email: " GUARDIAN@example.com ", name: "Test Guardian", phone: "+1 (202) 555-0100" };

test("HighLevel configuration requires both the sub-account and its token", () => {
  assert.equal(highLevelConfig({ GHL_LOCATION_ID: config.locationId }), null);
  assert.deepEqual(highLevelConfig({
    GHL_LOCATION_ID: config.locationId,
    GHL_PRIVATE_INTEGRATION_TOKEN: config.token,
  }), config);
});

test("HighLevel contact upsert sends only admissions contact fields to the configured location", async () => {
  const result = await upsertHighLevelContact({ ...contact, learner_name: "Private", notes: "Private" }, {
    config,
    fetchImpl: async (url, request) => {
      assert.equal(url, "https://services.leadconnectorhq.com/contacts/upsert");
      assert.equal(request.method, "POST");
      assert.equal(request.headers.Version, "v3");
      assert.equal(request.headers.Authorization, "Bearer test-token");
      assert.equal(request.redirect, "error");
      assert.deepEqual(JSON.parse(request.body), {
        locationId: config.locationId, email: "guardian@example.com", name: "Test Guardian", phone: "+12025550100",
      });
      return Response.json({ contact: { id: "contact-1", email: contact.email } });
    },
  });
  assert.deepEqual(result, { ok: true, contactId: "contact-1" });
});

test("HighLevel failures return retry information without leaking provider payloads", async () => {
  for (const [status, retryable] of [[401, false], [429, true], [503, true]]) {
    const result = await upsertHighLevelContact(contact, {
      config,
      fetchImpl: async () => new Response("Private provider response", { status }),
    });
    assert.deepEqual(result, { ok: false, reason: "provider_rejected", status, retryable });
  }
  const result = await upsertHighLevelContact(contact, { config, fetchImpl: async () => {
    throw new Error("Private transport error");
  } });
  assert.deepEqual(result, { ok: false, reason: "provider_unavailable", retryable: true });
});

test("admissions sync requires explicit activation and excludes reviews and child names", async () => {
  const environment = { GHL_PRIVATE_INTEGRATION_TOKEN: config.token, GHL_LOCATION_ID: config.locationId };
  assert.equal(enabledHighLevelConfig(environment), null);
  assert.deepEqual(enabledHighLevelConfig({ ...environment, GHL_ADMISSIONS_SYNC: "true" }), config);
  const payloads = [];
  const options = { config, fetchImpl: async (_url, request) => {
    payloads.push(JSON.parse(request.body));
    return Response.json({ contact: { id: "contact-1" } });
  } };
  const lead = { email: "parent@example.com", learner_name: "Child Name", notes: "Private" };
  assert.equal((await syncHighLevelAdmission(lead, "review", options)).reason, "not_an_admission");
  await syncHighLevelAdmission(lead, "trial", options);
  await syncHighLevelAdmission({ ...lead, guardian_name: "Parent Name" }, "trial", options);
  await syncHighLevelAdmission({ ...lead, age_band: "adult", learner_name: "Adult Student" }, "trial", options);
  await syncHighLevelAdmission({ ...lead, name: "Contact Name" }, "contact", options);
  assert.deepEqual(payloads.map((payload) => payload.name), [undefined, "Parent Name", "Adult Student", "Contact Name"]);
});

test("pipeline routing preserves an open opportunity or creates one in the intake stage", async () => {
  const pipeline = { ...config, pipelineId: "pipeline-1", stageId: "stage-1" };
  const lead = { email: "guardian@example.com", reference: "TR-2026-00042" };
  for (const hasOpportunity of [true, false]) {
    const calls = [];
    const result = await syncHighLevelAdmission(lead, "trial", {
      config: pipeline,
      fetchImpl: async (url, request) => {
        const target = new URL(url);
        calls.push(target.pathname);
        if (target.pathname === "/contacts/upsert") return Response.json({ contact: { id: "contact-1" } });
        if (target.pathname === "/opportunities/search") {
          assert.equal(target.searchParams.get("contactId"), "contact-1");
          assert.equal(target.searchParams.get("pipelineId"), pipeline.pipelineId);
          assert.equal(target.searchParams.get("status"), "open");
          const existing = { id: "opp-1", contactId: "contact-1", pipelineId: pipeline.pipelineId, status: "open" };
          return Response.json({ opportunities: hasOpportunity ? [existing] : [] });
        }
        assert.deepEqual(JSON.parse(request.body), {
          locationId: pipeline.locationId, pipelineId: pipeline.pipelineId, contactId: "contact-1",
          pipelineStageId: pipeline.stageId, status: "open", name: "OQC admissions TR-2026-00042",
        });
        return Response.json({ opportunity: { id: "opp-1" } });
      },
    });
    assert.deepEqual(result, { ok: true, contactId: "contact-1", opportunityId: "opp-1" });
    assert.equal(calls.includes("/opportunities/"), !hasOpportunity);
  }
});

test("a concurrent opportunity conflict is accepted only after the matching open record is found", async () => {
  const pipeline = { ...config, pipelineId: "pipeline-1", stageId: "stage-1" };
  const lead = { email: "guardian@example.com", reference: "MSG-2026-00042" };
  for (const found of [true, false]) {
    let searches = 0;
    const result = await syncHighLevelAdmission(lead, "contact", {
      config: pipeline,
      fetchImpl: async (url) => {
        const path = new URL(url).pathname;
        if (path === "/contacts/upsert") return Response.json({ contact: { id: "contact-1" } });
        if (path === "/opportunities/") return new Response(null, { status: 409 });
        searches++;
        const existing = { id: "opp-1", contactId: "contact-1", pipelineId: pipeline.pipelineId, status: "open" };
        return Response.json({ opportunities: searches === 2 && found ? [existing] : [] });
      },
    });
    assert.equal(searches, 2);
    assert.equal(result.ok, found);
  }
});

test("the Free Trial specification maps approved values and adds tags without replacing CRM tags", async () => {
  const keys = ["age_group", "course_interested_in", "teacher_preference_mf", "contact_consent", "form_name", "page_url", "utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const calls = [];
  let upserts = 0;
  const fetchImpl = async (url, request) => {
    const target = new URL(url);
    calls.push(target.pathname);
    if (target.pathname === "/opportunities/pipelines") {
      assert.equal(request.headers.Version, "v3");
      assert.equal(target.searchParams.get("locationId"), config.locationId);
      return Response.json({ pipelines: [
        { id: "hiring", name: "Hiring", stages: [{ id: "candidate", name: "New Applicant" }] },
        { id: "admissions", name: "Student Acquisition", stages: [{ id: "intake", name: "Form Submitted" }] },
      ] });
    }
    if (target.pathname === "/opportunities/search") {
      assert.equal(target.searchParams.get("pipelineId"), "admissions");
      assert.equal(target.searchParams.get("contactId"), "contact-1");
      const existing = { id: "opp-1", contactId: "contact-1", pipelineId: "admissions", status: "open" };
      return Response.json({ opportunities: upserts > 2 ? [existing] : [] });
    }
    if (target.pathname === "/opportunities/") {
      assert.deepEqual(JSON.parse(request.body), {
        locationId: config.locationId, pipelineId: "admissions", contactId: "contact-1",
        pipelineStageId: "intake", status: "open", name: "OQC admissions TR-2026-00142",
      });
      return Response.json({ opportunity: { id: "opp-1" } });
    }
    assert.equal(request.headers.Version, "2021-07-28");
    if (target.pathname.endsWith("/customFields")) {
      assert.equal(target.searchParams.get("model"), "contact");
      return Response.json({ customFields: keys.map(key => ({ fieldKey: `contact.${key}`, id: key })) });
    }
    const body = JSON.parse(request.body);
    if (target.pathname === "/contacts/upsert") {
      assert.deepEqual(body, {
        locationId: "test-location", email: "parent@example.com", phone: "+447700900123",
        firstName: "Test", lastName: "Ahmed Khan", country: "GB", source: "Website: Free Trial Form",
        customFields: [
          { id: "age_group", fieldValue: "Child (8 to 12)" },
          { id: "course_interested_in", fieldValue: "Noorani Qaida" },
          { id: "teacher_preference_mf", fieldValue: "Female teacher" },
          { id: "contact_consent", fieldValue: ["Yes, agreed to be contacted"] },
          { id: "form_name", fieldValue: "Free Trial Form" },
          { id: "page_url", fieldValue: "https://www.onlinequrancollege.com/free-trial?utm_medium=paid_social" },
          { id: "utm_source", fieldValue: "facebook" },
        ],
      });
      if (++upserts === 1) return new Response(null, { status: 503 });
      return Response.json({ contact: { id: "contact-1" } });
    }
    // A returning contact keeps the "website lead" tag, so it is removed first and re-added
    // with the others; that is what makes the HighLevel "tag added" workflow fire again.
    if (request.method === "DELETE") {
      assert.deepEqual(body, { tags: ["website lead"] });
      return Response.json({});
    }
    assert.deepEqual(body, { tags: ["website lead", "form: free trial", "country: united kingdom", "region: uk ireland"] });
    return Response.json({});
  };
  const lead = {
    reference: "TR-2026-00142", learner_name: "Test Ahmed Khan", guardian_name: "Test Parent", age_band: "child_8_12", email: "parent@example.com",
    phone: "+44 7700 900123", country: "United Kingdom", course: "Noorani Qaida", teacher_gender_pref: "female",
    utm: { ghl_trial_query: "utm_medium=paid_social&email=should-not-transfer", ghl_teacher_selected: true, utm_source: "facebook" },
  };
  const options = {
    config,
    fetchImpl,
    trialSiteUrl: "https://www.onlinequrancollege.com",
  };
  for (let i = 0; i < 2; i++) {
    assert.deepEqual(await syncHighLevelAdmission(lead, "trial", options), { ok: true, contactId: "contact-1", opportunityId: "opp-1" });
  }
  assert.deepEqual(calls, [
    "/locations/test-location/customFields", "/contacts/upsert", "/contacts/upsert", "/contacts/contact-1/tags", "/contacts/contact-1/tags",
    "/opportunities/pipelines", "/opportunities/search", "/opportunities/",
    "/contacts/upsert", "/contacts/contact-1/tags", "/contacts/contact-1/tags", "/opportunities/pipelines", "/opportunities/search",
  ]);
});

test("the Free Trial mapper covers the dropdown and omits absent or inferred values", async () => {
  const { COUNTRIES } = await import("../src/lib/constants.js");
  const { trialContact } = await import("../src/lib/server/highlevel-trial.js");
  const site = "https://www.onlinequrancollege.com";
  for (const [country] of COUNTRIES) {
    const { properties, fields } = trialContact({
      country, learner_name: "Test", age_band: "adult", teacher_gender_pref: "any",
      utm: { attribution_method: "search_referrer", utm_source: "google" },
    }, site);
    assert.equal(properties.tags[2], `country: ${country.toLowerCase()}`);
    assert.equal(properties.firstName, "Test");
    assert.equal(properties.lastName, undefined);
    if (["Other", "Kosovo"].includes(country)) assert.equal(properties.country, undefined);
    else assert.match(properties.country, /^[A-Z]{2}$/);
    assert.deepEqual(fields.map(([key]) => key), ["age_group", "contact_consent", "form_name", "page_url"]);
  }
});

test("a package chosen on the fees page reaches HighLevel as a tag", async () => {
  const { trialContact } = await import("../src/lib/server/highlevel-trial.js");
  const site = "https://www.onlinequrancollege.com";
  const base = { country: "United Kingdom", learner_name: "Test", age_band: "adult" };
  const tags = (notes) => trialContact({ ...base, notes }, site).properties.tags;
  assert.deepEqual(tags("Package of interest: Package 2\nTeacher preference: No preference."),
    ["website lead", "form: free trial", "country: united kingdom", "region: uk ireland", "package: package 2"]);
  assert.equal(tags("Package of interest: Weekend").at(-1), "package: weekend");
  assert.equal(tags("").length, 4);
  assert.equal(tags(undefined).length, 4);
  assert.equal(tags("Package of interest: <script>").length, 4);
  assert.equal(tags(`Package of interest: ${"x".repeat(41)}`).length, 4);
});

test("contact form and USA landing leads reach HighLevel with a source and website tags", async () => {
  const { websiteFormProperties } = await import("../src/lib/server/highlevel-trial.js");
  assert.deepEqual(websiteFormProperties("contact", "United Kingdom"), {
    source: "Website: Contact Form", tags: ["website lead", "form: contact", "country: united kingdom", "region: uk ireland"],
  });
  assert.deepEqual(websiteFormProperties("usa", "United States").tags, ["website lead", "form: usa landing page", "country: united states", "region: north america"]);
  assert.deepEqual(websiteFormProperties("contact", "").tags, ["website lead", "form: contact"]);
  assert.equal(websiteFormProperties("unknown", "United Kingdom"), null);

  const calls = [];
  const fetchImpl = async (url, request) => {
    const path = new URL(url).pathname;
    calls.push([path, request.headers.Version, JSON.parse(request.body)]);
    return path === "/contacts/upsert" ? Response.json({ contact: { id: "contact-9" } }) : Response.json({});
  };
  const lead = { email: "parent@example.com", name: "Test Parent", phone: "+44 7700 900123", country: "United Kingdom", message: "Private" };
  assert.deepEqual(await syncHighLevelAdmission(lead, "contact", { config, fetchImpl, form: "contact" }), { ok: true, contactId: "contact-9" });
  assert.deepEqual(calls[0], ["/contacts/upsert", "v3", { locationId: "test-location", email: "parent@example.com", name: "Test Parent", phone: "+447700900123", source: "Website: Contact Form" }]);
  assert.deepEqual(calls[1], ["/contacts/contact-9/tags", "2021-07-28", { tags: ["website lead"] }]);
  assert.deepEqual(calls[2], ["/contacts/contact-9/tags", "2021-07-28", { tags: ["website lead", "form: contact", "country: united kingdom", "region: uk ireland"] }]);
  assert.equal(calls.length, 3);
  assert.doesNotMatch(JSON.stringify(calls), /Private/, "the message text never leaves the website");
});

test("careers applications go to the hiring trigger, never the student workflow or pipeline", async () => {
  const { websiteFormProperties } = await import("../src/lib/server/highlevel-trial.js");
  const { contactFormKey, isCareersLead } = await import("../src/lib/careers.js");
  assert.deepEqual(websiteFormProperties("careers", "Pakistan"), {
    source: "Website: Careers Form", tags: ["website job applicant", "form: careers", "country: pakistan", "region: south asia"],
  });
  assert.equal(contactFormKey({ lead_type: "contact", subject: "Careers & Opportunities" }), "careers");
  assert.equal(contactFormKey({ lead_type: "contact", subject: "Course enquiry" }), "contact");
  assert.equal(isCareersLead({ lead_type: "trial", subject: "Careers & Opportunities" }), false);

  const calls = [];
  const fetchImpl = async (url, request) => {
    const path = new URL(url).pathname;
    calls.push([path, request.method, JSON.parse(request.body)]);
    return path === "/contacts/upsert" ? Response.json({ contact: { id: "c-7" } }) : Response.json({});
  };
  const withPipeline = { ...config, pipelineId: "pipe", stageId: "stage" };
  const lead = { email: "teacher@example.com", name: "Applicant", phone: "0320 8123456", country: "Pakistan", reference: "MSG-2026-00099" };
  assert.deepEqual(await syncHighLevelAdmission(lead, "contact", { config: withPipeline, fetchImpl, form: "careers" }), { ok: true, contactId: "c-7" });
  assert.equal(calls[0][2].source, "Website: Careers Form");
  assert.deepEqual(calls[1], ["/contacts/c-7/tags", "DELETE", { tags: ["website job applicant"] }]);
  assert.deepEqual(calls[2], ["/contacts/c-7/tags", "POST", { tags: ["website job applicant", "form: careers", "country: pakistan", "region: south asia"] }]);
  assert.equal(calls.length, 3, "no Student Acquisition opportunity for a job applicant");
  assert.doesNotMatch(JSON.stringify(calls), /website lead/);
});

test("a local phone number is sent to HighLevel with the lead's calling code", async () => {
  const sent = [];
  const fetchImpl = async (url, request) => {
    const path = new URL(url).pathname;
    if (path === "/contacts/upsert") sent.push(JSON.parse(request.body).phone);
    return path === "/contacts/upsert" ? Response.json({ contact: { id: "c" } }) : Response.json({});
  };
  const base = { email: "a@example.com", name: "A" };
  for (const [phone, country] of [["0320 8123456", "Pakistan"], ["320 8123456", "Pakistan"], ["+92 320 8123456", "Pakistan"], ["07700 900123", "United Kingdom"], ["12", "Pakistan"]]) {
    await syncHighLevelAdmission({ ...base, phone, country }, "contact", { config, fetchImpl, form: "contact" });
  }
  assert.deepEqual(sent, ["+923208123456", "+923208123456", "+923208123456", "+447700900123", undefined]);
});

test("a rejected opportunity call is stored with its step and cause", async () => {
  assert.equal(crmFailureDetail({ ok: false, reason: "provider_rejected", status: 401, step: "opportunity" }), "provider_rejected_opportunity_unauthorized");
  assert.equal(crmFailureDetail({ ok: false, reason: "provider_rejected", status: 503, step: "pipeline" }), "provider_rejected_pipeline_error");
  assert.equal(crmFailureDetail({ ok: false, reason: "provider_rejected", status: 401 }), "provider_rejected");
  for (const status of [400, 401, 403, 404, 422, 429, 500]) assert.match(crmFailureDetail({ reason: "provider_rejected", status, step: "opportunity" }), /^[a-z_]{1,60}$/);
  const fetchImpl = async (url) => String(url).includes("/contacts/upsert")
    ? Response.json({ contact: { id: "c1" } })
    : new Response("{}", { status: 401 });
  const result = await syncHighLevelAdmission({ reference: "MSG-2026-00001", email: "parent@example.com", name: "Test" }, "contact", { config: { token: "t", locationId: "l", pipelineId: "p", stageId: "s" }, fetchImpl });
  assert.equal(crmFailureDetail(result), "provider_rejected_opportunity_unauthorized");
});

test("trial contact carries a valid fbclid and drops a malformed one", async () => {
  const { trialContact } = await import("../src/lib/server/highlevel-trial.js");
  const base = { learner_name: "Test Ahmed", country: "United Kingdom", age_band: "child_8_12", course: "Noorani Qaida" };
  const good = trialContact({ ...base, utm: { fbclid: "IwAR0abcDEF123_-xyz" } }, "https://www.onlinequrancollege.com");
  assert.deepEqual(good.fields.find(([key]) => key === "ad_fbclid"), ["ad_fbclid", "IwAR0abcDEF123_-xyz"]);
  const bad = trialContact({ ...base, utm: { fbclid: "x y<script>" } }, "https://www.onlinequrancollege.com");
  assert.equal(bad.fields.some(([key]) => key === "ad_fbclid"), false);
});
