interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetFetcher;
  VAPI_PRIVATE_KEY: string;
  VAPI_PHONE_ID: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/call' && request.method === 'POST') {
      try {
        const body = (await request.json()) as {
          name?: string;
          company?: string;
          phone?: string;
          firstMessage?: string;
          systemPrompt?: string;
        };

        const name = (body.name || 'Client').trim();
        const company = (body.company || '').trim();
        const phone = (body.phone || '').replace(/\s+/g, '');

        if (!phone.startsWith('+')) {
          return Response.json(
            { error: 'Format numéro invalide (ex: +2126...)' },
            { status: 400 }
          );
        }

        if (!env.VAPI_PRIVATE_KEY || !env.VAPI_PHONE_ID) {
          return Response.json(
            { error: 'Clés VAPI manquantes dans Cloudflare (VAPI_PRIVATE_KEY / VAPI_PHONE_ID).' },
            { status: 500 }
          );
        }

        const firstMessage = (
          body.firstMessage ||
          `Bonjour ${name}, bienvenue chez Africa Equity Group !`
        )
          .replace(/\{\{name\}\}/g, name)
          .replace(/\{\{company\}\}/g, company);

        const systemPrompt = (
          body.systemPrompt ||
          `Tu es l'assistant vocal d'Africa Equity Group. Souhaite la bienvenue à ${name}${company ? ` de ${company}` : ''}.`
        )
          .replace(/\{\{name\}\}/g, name)
          .replace(/\{\{company\}\}/g, company);

        const vapiRes = await fetch('https://api.vapi.ai/call', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.VAPI_PRIVATE_KEY.trim()}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phoneNumberId: env.VAPI_PHONE_ID.trim(),
            customer: {
              number: phone,
              name: `${name}${company ? ` (${company})` : ''}`,
            },
            assistant: {
              firstMessage,
              model: {
                provider: 'openai',
                model: 'gpt-4o-mini',
                messages: [{ role: 'system', content: systemPrompt }],
              },
              voice: {
                provider: '11labs',
                voiceId: '21m00Tcm4TlvDq8ikWAM',
              },
            },
          }),
        });

        const vapiData = (await vapiRes.json()) as { message?: string };
        if (!vapiRes.ok) {
          return Response.json(
            { error: vapiData.message || 'Erreur Vapi' },
            { status: vapiRes.status }
          );
        }

        return Response.json({ success: true, call: vapiData });
      } catch (err) {
        return Response.json(
          { error: err instanceof Error ? err.message : 'Erreur serveur' },
          { status: 500 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
