// The parent portal is a draft (owner, 29 Dec 2026: "draft mein kar do, block na karo"): nobody used it and no result is published.
// While this is false, next.config.mjs sends /parents to the contact page, robots.txt does not name it, and the footer and the
// chatbot facts leave it out. Accounts, results and the staff pages stay as they are. To open it again set this to true and
// follow docs/subsystems/parent-portal-draft.md.
export const PARENT_PORTAL_OPEN = false;
