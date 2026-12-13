export interface Env {
  VAPI_PRIVATE_KEY: string;
  VAPI_PHONE_ID: string;
}

const HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AICall — Équipe Commerciale IA Vocale</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen bg-[#06090F] text-white font-sans antialiased">
  <header class="border-b border-white/10 bg-[#06090F]/80 backdrop-blur-md">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black">AI</div>
        <span class="font-bold text-lg">AI<span class="text-emerald-400">Call</span> <span class="ml-2 text-[11px] uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">Beta VIP</span></span>
      </div>
      <span class="text-xs text-slate-400 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>Système Actif 24/7</span>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-6 pt-14 pb-24 grid lg:grid-cols-12 gap-12 items-center">
    <div class="lg:col-span-6 space-y-6">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
        ✨ Rappel IA Instantané en 5 Secondes
      </div>
      <h1 class="text-4xl sm:text-5xl font-extrabold leading-tight">
        Votre équipe commerciale IA qui <span class="text-emerald-400">appelle vos leads</span> en temps réel.
      </h1>
      <p class="text-slate-300 text-base leading-relaxed">
        Inscrivez votre entreprise sur la liste d’attente privée. Dès que vous validez, <strong class="text-white">notre assistant IA vous appelle immédiatement</strong> pour vous souhaiter la bienvenue dans notre système.
      </p>
      <div class="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
        <div><div class="text-2xl font-bold">&lt; 5s</div><div class="text-xs text-slate-400">Délai rappel IA</div></div>
        <div><div class="text-2xl font-bold text-emerald-400">24/7</div><div class="text-xs text-slate-400">Qualification</div></div>
        <div><div class="text-2xl font-bold">FR / AR / EN</div><div class="text-xs text-slate-400">Voix naturelle</div></div>
      </div>
    </div>

    <div class="lg:col-span-6">
      <div class="rounded-3xl bg-[#0B111E] border border-emerald-500/30 p-7 sm:p-9 shadow-2xl">
        <div id="form-box">
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-xl font-bold">Rejoindre la Waiting List VIP</h2>
            <span class="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300">14 places</span>
          </div>
          <p class="text-slate-400 text-sm mb-6">Remplissez vos infos : notre IA vous appelle instantanément.</p>

          <form id="waitlist-form" class="space-y-4">
            <div>
              <label class="block text-xs text-slate-300 mb-1">Nom complet *</label>
              <input id="name" type="text" required placeholder="Ex: Youssef Benali" class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400" />
            </div>
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs text-slate-300 mb-1">Entreprise *</label>
                <input id="company" type="text" required placeholder="Ex: Atlas Tech" class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400" />
              </div>
              <div>
                <label class="block text-xs text-slate-300 mb-1">Secteur</label>
                <select id="sector" class="w-full px-3.5 py-3 rounded-xl bg-[#11192A] border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400">
                  <option>B2B / SaaS</option>
                  <option>Immobilier</option>
                  <option>E-commerce</option>
                  <option>Clinique / Santé</option>
                  <option>Autre</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs text-slate-300 mb-1">Téléphone (avec +212...) *</label>
              <input id="phone" type="tel" required placeholder="+212612345678" class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400" />
            </div>
            <div id="error-box" class="hidden p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs"></div>
            <button id="submit-btn" type="submit" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 font-bold text-sm cursor-pointer hover:opacity-95 transition">
              Rejoindre & Recevoir l’Appel IA Maintenant →
            </button>
          </form>
        </div>

        <div id="success-box" class="hidden py-8 text-center space-y-4">
          <div class="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-3xl animate-bounce">📞</div>
          <h3 class="text-2xl font-bold">Votre téléphone sonne !</h3>
          <p id="success-text" class="text-slate-300 text-sm"></p>
          <button onclick="location.reload()" class="text-xs text-slate-400 underline cursor-pointer">Inscrire un autre collaborateur</button>
        </div>
      </div>
    </div>
  </main>

  <script>
    document.getElementById('waitlist-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('submit-btn');
      const errBox = document.getElementById('error-box');
      const name = document.getElementById('name').value.trim();
      const company = document.getElementById('company').value.trim();
      const sector = document.getElementById('sector').value;
      const phone = document.getElementById('phone').value.trim();

      errBox.classList.add('hidden');
      btn.disabled = true;
      btn.textContent = 'Lancement de votre appel IA...';

      try {
        const res = await fetch('/api/call', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, company, sector, phone })
        });
        const data = await res.json();
        if (!res.ok || data.error) {
          errBox.textContent = data.error || 'Erreur lors de l’appel.';
          errBox.classList.remove('hidden');
          btn.disabled = false;
          btn.textContent = 'Rejoindre & Recevoir l’Appel IA Maintenant →';
        } else {
          document.getElementById('form-box').classList.add('hidden');
          document.getElementById('success-text').textContent = 'Notre IA appelle ' + phone + ' pour souhaiter la bienvenue à ' + name + ' (' + company + ').';
          document.getElementById('success-box').classList.remove('hidden');
        }
      } catch {
        errBox.textContent = 'Erreur réseau.';
        errBox.classList.remove('hidden');
        btn.disabled = false;
        btn.textContent = 'Rejoindre & Recevoir l’Appel IA Maintenant →';
      }
    });
  </script>
</body>
</html>`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/call' && request.method === 'POST') {
      try {
        const body = (await request.json()) as {
          name?: string;
          company?: string;
          sector?: string;
          phone?: string;
        };

        const name = (body.name || 'Client').trim();
        const company = (body.company || '').trim();
        const sector = (body.sector || '').trim();
        const phone = (body.phone || '').replace(/\s+/g, '');

        if (!phone.startsWith('+')) {
          return Response.json({ error: 'Format numéro invalide (ex: +2126...)' }, { status: 400 });
        }

        const vapiRes = await fetch('https://api.vapi.ai/call', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.VAPI_PRIVATE_KEY.trim()}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phoneNumberId: env.VAPI_PHONE_ID.trim(),
            customer: { number: phone, name: `${name} (${company})` },
            assistant: {
              firstMessage: `Bonjour ${name}, bienvenue chez Africa Equity Group ! Votre accès prioritaire pour ${company} est bien enregistré. Marhba bik f system dyalna !`,
              model: {
                provider: 'openai',
                model: 'gpt-4o-mini',
                messages: [{
                  role: 'system',
                  content: `Tu es l'assistant vocal d'Africa Equity Group. Tu appelles ${name} de ${company} (${sector}) qui vient de s'inscrire sur la waiting list. Souhaite-lui la bienvenue dans notre système et demande-lui brièvement ses besoins d'appels. Sois chaleureux et bref.`
                }],
              },
              voice: { provider: '11labs', voiceId: '21m00Tcm4TlvDq8ikWAM' },
            },
          }),
        });

        const vapiData = (await vapiRes.json()) as { message?: string };
        if (!vapiRes.ok) {
          return Response.json({ error: vapiData.message || 'Erreur Vapi' }, { status: vapiRes.status });
        }

        return Response.json({ success: true, call: vapiData });
      } catch (err) {
        return Response.json({ error: err instanceof Error ? err.message : 'Erreur serveur' }, { status: 500 });
      }
    }

    return new Response(HTML, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
};
