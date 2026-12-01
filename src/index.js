const demoPlayers = [
  { id: "demo-001", name: "Demo Striker", position: "ST", rating: 85 },
  { id: "demo-002", name: "Demo Midfielder", position: "CM", rating: 83 },
  { id: "demo-003", name: "Demo Defender", position: "CB", rating: 82 }
];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data, null, 2), {
        status,
        headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
      });

    if (request.method !== "GET") {
      return json({ ok: false, error: "Method not allowed" }, 405);
    }

    if (url.pathname === "/" || url.pathname === "/health") {
      return json({
        ok: true,
        service: "FIFA Private Backend",
        status: "online",
        mode: "independent-demo",
        timestamp: new Date().toISOString()
      });
    }

    if (url.pathname === "/players") {
      return json({ ok: true, count: demoPlayers.length, players: demoPlayers });
    }

    return json({ ok: false, error: "Route not found" }, 404);
  }
};
