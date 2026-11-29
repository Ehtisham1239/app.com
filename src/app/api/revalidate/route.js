import { permitsMutation } from "@/lib/request-origin";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { SUPABASE_KEY, SUPABASE_URL, SUPABASE_CONFIGURED } from "@/lib/config";

const reply = (body, status = 200) => NextResponse.json(body, {
  status,
  headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
});

// Called by the admin panel after a save so the public website shows the change straight away
// instead of after the 5-minute cache. Only signed-in, active admins may trigger it.
export async function POST(request) {
  if (!permitsMutation(request)) return reply({ error: "Cross-site request rejected." }, 403);
  if (!SUPABASE_CONFIGURED) return reply({ error: "CMS connection is pending." }, 503);
  const store = await cookies();
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: { getAll: () => store.getAll(), setAll() {} },
  });
  const { data } = await supabase.auth.getUser();
  if (!data?.user) return reply({ error: "Sign in first." }, 401);
  const { data: staff } = await supabase.rpc("is_staff");
  if (staff !== true) return reply({ error: "Not allowed." }, 403);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");
  return reply({ ok: true });
}
