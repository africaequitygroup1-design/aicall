export interface Env {
  VAPI_PRIVATE_KEY: string;
  VAPI_PHONE_ID: string;
}

const HTML = `<!DOCTYPE html>
<html lang="fr" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AICall — Autonomous Voice Infrastructure 2026</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
    .mono { font-family: 'JetBrains Mono', monospace; }

    body {
      background-color: #030305;
      color: #F4F4F6;
      overflow-x: hidden;
    }

    /* 2026 Animated AI Voice Core Orb */
    @keyframes morph {
      0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg) scale(1); }
      33% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(120deg) scale(1.06); }
      66% { border-radius: 50% 60% 30% 60% / 30% 40% 70% 50%; transform: rotate(240deg) scale(0.96); }
    }
    .voice-orb {
      animation: morph 10s ease-in-out infinite;
      background: conic-gradient(from 90deg at 50% 50%, #10b981, #06b6d4, #6366f1, #10b981);
      filter: blur(28px);
    }

    /* Live Audio Equalizer Bars */
    @keyframes eq {
      0%, 100% { height: 6px; }
      50% { height: 26px; }
    }
    .eq-bar {
      animation: eq 1.1s ease-in-out infinite;
    }

    /* Glass Bento Surface */
    .bento-card {
      background: linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%);
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 24px 60px -15px rgba(0,0,0,0.75), inset 0 1px 0 0 rgba(255,255,255,0.08);
      backdrop-filter: blur(24px);
    }
    .bento-card:hover {
      border-color: rgba(16, 185, 129, 0.35);
    }

    /* Subtle Dot Matrix */
    .dot-bg {
      background-image: radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px);
      background-size: 24px 24px;
    }
  </style>
</head>
<body class="min-h-screen dot-bg selection:bg-emerald-400 selection:text-black">

  <!-- Ambient Top Spotlight -->
  <div class="fixed top-[-220px] left-1/2 -translate-x-1/2 w-[900px] h-[440px] rounded-full bg-emerald-500/15 blur-[140px] pointer-events-none"></div>

  <!-- Floating Pill Navbar (2026 Spatial Style) -->
  <nav class="sticky top-4 z-50 px-4">
    <div class="max-w-5xl mx-auto h-14 px-5 rounded-full bg-black/60 border border-white/10 backdrop-blur-xl flex items-center justify-between shadow-2xl">
      <div class="flex items-center gap-3">
        <div class="relative w-7 h-7 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-400 flex items-center justify-center">
          <span class="w-2.5 h-2.5 rounded-full bg-black"></span>
        </div>
        <span class="font-bold tracking-tight text-base">AICall<span class="text-emerald-400">.ai</span></span>
        <span class="hidden sm:inline-block mono text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400">v2.6 ENGINE</span>
      </div>

      <div class="flex items-center gap-4">
        <div class="hidden md:flex items-center gap-2 text-xs text-zinc-400">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Latence vocale : <strong class="text-white mono">380ms</strong></span>
        </div>
        <a href="#waitlist" class="text-xs font-semibold px-4 py-2 rounded-full bg-white text-black hover:bg-emerald-400 transition">
          Tester l’IA en direct
        </a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <main class="max-w-6xl mx-auto px-6 pt-16 pb-24">
    <div class="grid lg:grid-cols-12 gap-12 items-center">

      <!-- Left: Next-Gen Pitch + Live Voice Preview -->
      <div class="lg:col-span-6 space-y-8">
        <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-zinc-300">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Infrastructures d’Appels Autonomes • Maroc &amp; Global</span>
        </div>

        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04]">
          Des agents vocaux IA indistinguables de{' '}
          <span class="bg-gradient-to-r from-white via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
            l’humain.
          </span>
        </h1>

        <p class="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
          Rejoignez la liste d’attente privée. À la seconde où vous soumettez votre entreprise,{' '}
          <span class="text-white font-medium">notre moteur vocal vous appelle sur votre mobile</span> pour vous souhaiter la bienvenue en direct.
        </p>

        <!-- Interactive Live Voice Card (2026 Bento Widget) -->
        <div class="bento-card rounded-3xl p-5 flex items-center justify-between gap-4 max-w-md transition">
          <div class="flex items-center gap-4">
            <div class="relative w-12 h-12 flex items-center justify-center">
              <div class="voice-orb absolute inset-0 opacity-80"></div>
              <div class="relative w-9 h-9 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-xs font-bold text-emerald-300">
                AI
              </div>
            </div>
            <div>
              <div class="text-xs font-semibold text-white">Agent d’Accueil VIP</div>
              <div class="text-[11px] text-zinc-400 mono">FR • Darija • EN • Neural Voice</div>
            </div>
          </div>

          <!-- Animated Waveform -->
          <div class="flex items-center gap-1 h-8 px-3">
            <span class="eq-bar w-1 bg-emerald-400 rounded-full" style="animation-delay:0.0s"></span>
            <span class="eq-bar w-1 bg-cyan-400 rounded-full" style="animation-delay:0.2s"></span>
            <span class="eq-bar w-1 bg-emerald-400 rounded-full" style="animation-delay:0.4s"></span>
            <span class="eq-bar w-1 bg-indigo-400 rounded-full" style="animation-delay:0.1s"></span>
            <span class="eq-bar w-1 bg-emerald-400 rounded-full" style="animation-delay:0.3s"></span>
            <span class="eq-bar w-1 bg-cyan-400 rounded-full" style="animation-delay:0.5s"></span>
          </div>
        </div>

        <!-- Bento Metrics -->
        <div class="grid grid-cols-3 gap-3 pt-2">
          <div class="bento-card rounded-2xl p-4">
            <div class="text-2xl font-bold tracking-tight text-white">&lt; 5 sec</div>
            <div class="text-[11px] text-zinc-400 mt-1">Rappel automatique</div>
          </div>
          <div class="bento-card rounded-2xl p-4">
            <div class="text-2xl font-bold tracking-tight text-emerald-400">99.4%</div>
            <div class="text-[11px] text-zinc-400 mt-1">Compréhension voix</div>
          </div>
          <div class="bento-card rounded-2xl p-4">
            <div class="text-2xl font-bold tracking-tight text-white">10,000+</div>
            <div class="text-[11px] text-zinc-400 mt-1">Appels simultanés</div>
          </div>
        </div>
      </div>

      <!-- Right: Spatial Glass Waitlist Form -->
      <div id="waitlist" class="lg:col-span-6 relative">
        <div class="voice-orb absolute -inset-2 opacity-25 pointer-events-none"></div>

        <div class="relative bento-card rounded-[28px] p-7 sm:p-10">
          <div id="form-box">
            <div class="flex items-center justify-between gap-3 mb-2">
              <span class="mono text-[11px] uppercase tracking-widest text-emerald-400">Early Access • Batch #04</span>
              <span class="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-medium">
                12 places dispo
              </span>
            </div>

            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Activer votre démo vocale
            </h2>
            <p class="text-zinc-400 text-sm mt-1.5 mb-7">
              Entrez vos coordonnées : votre téléphone sonne immédiatement avec un message personnalisé pour votre société.
            </p>

            <form id="waitlist-form" class="space-y-4">
              <div>
                <label class="block text-xs font-medium text-zinc-300 mb-1.5">Nom &amp; Prénom *</label>
                <input id="name" type="text" required placeholder="Karim El Amrani"
                  class="w-full px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-emerald-400 focus:bg-white/[0.06] transition" />
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-zinc-300 mb-1.5">Entreprise *</label>
                  <input id="company" type="text" required placeholder="Nova Capital"
                    class="w-full px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-emerald-400 focus:bg-white/[0.06] transition" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-zinc-300 mb-1.5">Secteur</label>
                  <select id="sector"
                    class="w-full px-4 py-3.5 rounded-2xl bg-[#0B0C10] border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400 transition">
                    <option>B2B / SaaS</option>
                    <option>Immobilier &amp; Promotion</option>
                    <option>E-commerce &amp; COD</option>
                    <option>Finance &amp; Assurance</option>
                    <option>Clinique &amp; Santé</option>
                    <option>Autre</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-medium text-zinc-300 mb-1.5">Numéro de téléphone (format international) *</label>
                <input id="phone" type="tel" required placeholder="+212612345678"
                  class="w-full px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 text-sm mono focus:outline-none focus:border-emerald-400 focus:bg-white/[0.06] transition" />
              </div>

              <div id="error-box" class="hidden p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs"></div>

              <button id="submit-btn" type="submit"
                class="w-full py-4 px-6 rounded-2xl bg-white hover:bg-emerald-400 text-black font-bold text-sm tracking-tight transition-all duration-200 shadow-lg shadow-white/5 cursor-pointer">
                Recevoir mon appel IA maintenant →
              </button>

              <p class="text-[11px] text-center text-zinc-500 pt-1">
                Appel vocal automatisé instantané • Aucune carte bancaire requise
              </p>
            </form>
          </div>

          <!-- Live Calling State -->
          <div id="success-box" class="hidden py-10 text-center space-y-6">
            <div class="relative w-24 h-24 mx-auto flex items-center justify-center">
              <div class="voice-orb absolute inset-0"></div>
              <div class="relative w-16 h-16 rounded-full bg-black border border-emerald-400/50 flex items-center justify-center text-emerald-400">
                <svg class="w-7 h-7 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
            </div>

            <div class="space-y-2">
              <span class="mono text-[11px] uppercase tracking-widest text-emerald-400">● Appel en cours</span>
              <h3 class="text-2xl sm:text-3xl font-bold text-white">Décrochez votre téléphone</h3>
              <p id="success-text" class="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed"></p>
            </div>

            <button onclick="location.reload()" class="text-xs text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer">
              Tester avec un autre numéro
            </button>
          </div>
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
      btn.textContent = 'Connexion à l’agent vocal...';

      try {
        const res = await fetch('/api/call', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, company, sector, phone })
        });
        const data = await res.json();
        if (!res.ok || data.error) {
          errBox.textContent = data.error || 'Erreur lors du lancement de l’appel.';
          errBox.classList.remove('hidden');
          btn.disabled = false;
          btn.textContent = 'Recevoir mon appel IA maintenant →';
        } else {
          document.getElementById('form-box').classList.add('hidden');
          document.getElementById('success-text').textContent = 'Notre agent appelle ' + phone + ' pour souhaiter la bienvenue à ' + name + ' (' + company + ') dans notre système.';
          document.getElementById('success-box').classList.remove('hidden');
        }
      } catch {
        errBox.textContent = 'Erreur réseau.';
        errBox.classList.remove('hidden');
        btn.disabled = false;
        btn.textContent = 'Recevoir mon appel IA maintenant →';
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
