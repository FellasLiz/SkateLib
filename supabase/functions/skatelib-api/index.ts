// Shared suggestion inbox for the SkateLib static site.
// Deploy as a Supabase Edge Function named "skatelib-api".
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-admin-password",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type": "application/json" },
});
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const adminPassword = Deno.env.get("SKATELIB_ADMIN_PASSWORD");
  if (!url || !serviceKey || !adminPassword) return json({ error: "Server is not configured." }, 500);
  const rest = `${url}/rest/v1/skatelib_suggestions`;
  const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json", Prefer: "return=representation" };

  if (req.method === "POST") {
    const body = await req.json().catch(() => null);
    const s = body?.suggestion;
    if (body?.action !== "submit" || !s || typeof s.name !== "string" || !s.name.trim() || s.name.length > 80) return json({ error: "Invalid suggestion." }, 400);
    const record = { id: s.id, name: s.name.trim(), group_name: String(s.group || "Other").slice(0, 80), subgroup: String(s.subgroup || "").slice(0, 80), description: String(s.description || "").slice(0, 400), submitter: String(s.submitter || "").slice(0, 40), status: "pending", created_at: new Date().toISOString() };
    const response = await fetch(rest, { method: "POST", headers, body: JSON.stringify(record) });
    return response.ok ? json({ ok: true }) : json({ error: "Could not save suggestion." }, 502);
  }

  if (req.headers.get("x-admin-password") !== adminPassword) return json({ error: "Unauthorized." }, 401);
  if (req.method === "GET") {
    const response = await fetch(`${rest}?select=*&order=created_at.desc`, { headers });
    if (!response.ok) return json({ error: "Could not load inbox." }, 502);
    const rows = await response.json();
    return json({ suggestions: rows.map((r: any) => ({ id: r.id, name: r.name, group: r.group_name, subgroup: r.subgroup, description: r.description, submitter: r.submitter, status: r.status, createdAt: r.created_at })) });
  }
  if (req.method === "PATCH") {
    const body = await req.json().catch(() => null);
    if (!body?.id || !["accepted", "rejected"].includes(body.status)) return json({ error: "Invalid review." }, 400);
    const response = await fetch(`${rest}?id=eq.${encodeURIComponent(body.id)}`, { method: "PATCH", headers, body: JSON.stringify({ status: body.status }) });
    return response.ok ? json({ ok: true }) : json({ error: "Could not update suggestion." }, 502);
  }
  return json({ error: "Method not allowed." }, 405);
});
