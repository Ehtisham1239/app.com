// Preloaded with NODE_OPTIONS="--import ./scripts/lib/install-fetch-retry.mjs" by the
// scheduled SEO workflows, so every audit script (and the children seo-agent-audit spawns)
// retries connection-level failures. Set OQC_FETCH_RETRY=0 to turn it off.
import { withRetry } from "./fetch-retry.mjs";

if (process.env.OQC_FETCH_RETRY !== "0") globalThis.fetch = withRetry(globalThis.fetch.bind(globalThis));
