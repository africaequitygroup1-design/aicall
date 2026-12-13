export interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  VAPI_PRIVATE_KEY: string;
  VAPI_PHONE_ID: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Gère l'appel Vapi sur /api/call
    if (url.pathname === "/api/call" && request.method === "POST") {
      try {
        const { contacts, systemPrompt, firstMessage, voiceId } = (await request.json()) as any;

        if (!contacts || !Array.isArray(contacts) || contacts.length === 0) {
          return Response.json({ error: "Ajoute au moins un numéro" }, { status: 400 });
        }

        const results = [];
        for (const contact of contacts.slice(0, 10)) {
          const res = await fetch("https://api.vapi.ai/call/phone", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${env.VAPI_PRIVATE_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              phoneNumberId: env.VAPI_PHONE_ID,
              customer: {
                number: contact.phone,
                name: contact.name || "Client",
              },
              assistant: {
                model: {
                  provider: "openai",
                  model: "gpt-4o-mini",
                  messages: [
                    {
                      role: "system",
                      content: systemPrompt.replace("{{name}}", contact.name || "Client"),
                    },
                  ],
                },
                voice: {
                  provider: "11labs",
                  voiceId: voiceId || "21m00Tcm4TlvDq8ikWAM",
                },
                firstMessage: firstMessage.replace("{{name}}", contact.name || "Client"),
                maxDurationSeconds: 120,
              },
            }),
          });

          const data = (await res.json()) as any;
          results.push({
            phone: contact.phone,
            callId: data.id,
            status: data.status || data.message || "initiated",
          });
        }

        return Response.json({ success: true, calls: results });
      } catch (err: any) {
        return Response.json({ error: err.message }, { status: 500 });
      }
    }

    // Sert l'interface React pour toutes les autres routes
    return env.ASSETS.fetch(request);
  },
};
