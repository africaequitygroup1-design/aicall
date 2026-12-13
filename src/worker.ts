import React, { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState('B2B / SaaS');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'calling' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !phone.trim()) return;

    setLoading(true);
    setStatus('idle');
    setErrorMsg('');

    const welcomeFirstMessage = `Bonjour ${name}, bienvenue chez Africa Equity Group ! Votre accès prioritaire pour ${company} est bien enregistré sur notre liste d'attente. Avez-vous trente secondes pour activer votre démo vocale ?`;

    const welcomeSystemPrompt = `Tu es l'assistant vocal officiel d'Africa Equity Group. Tu appelles ${name}, de l'entreprise ${company} (secteur : ${sector}), qui vient tout juste de s'inscrire sur la liste d'attente VIP de notre plateforme d'appels IA. Souhaite-lui chaleureusement la bienvenue ("Marhba bik f system dyalna" / "Bienvenue dans notre système"), confirme que son entreprise ${company} est prioritaire, et demande-lui brièvement combien d'appels commerciaux ou de support ils gèrent par mois afin de préparer son accès. Sois naturel, enthousiaste, professionnel et concis (maximum 2 phrases par réponse).`;

    try {
      const res = await fetch('/api/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          phone: phone.trim(),
          firstMessage: welcomeFirstMessage,
          systemPrompt: welcomeSystemPrompt,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        setStatus('error');
        setErrorMsg(data.error || 'Impossible de lancer l’appel pour le moment.');
      } else {
        setStatus('calling');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Erreur réseau. Vérifie ta connexion.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06090F] text-white selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden font-sans">
      {/* Background Glow Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-15%] left-[15%] w-[520px] h-[520px] rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[10%] w-[480px] h-[480px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/10 backdrop-blur-md bg-[#06090F]/70">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <svg className="w-5 h-5 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tight">
              AI<span className="text-emerald-400">Call</span>
              <span className="ml-2 text-[11px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Beta VIP
              </span>
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Système Vocal Actif 24/7
          </span>
        </div>
      </header>

      {/* Main Hero + Waiting List Section */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
              <span>✨</span>
              <span>Accès Anticipé • Rappel IA Instantané en 5 Secondes</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Votre équipe commerciale IA qui{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                appelle vos leads
              </span>{' '}
              en temps réel.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Inscrivez votre entreprise sur la liste d’attente privée. Dès que vous validez le formulaire,{' '}
              <strong className="text-white font-semibold">notre assistant IA vous appelle immédiatement</strong> sur votre téléphone pour vous souhaiter la bienvenue et activer votre accès.
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/10">
              <div>
                <div className="text-2xl font-bold text-white">&lt; 5s</div>
                <div className="text-xs text-slate-400 mt-0.5">Délai de rappel IA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400">24/7</div>
                <div className="text-xs text-slate-400 mt-0.5">Qualification auto</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">FR / AR / EN</div>
                <div className="text-xs text-slate-400 mt-0.5">Voix ultra-naturelle</div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400 pt-1">
              <span>⚡ Déploiement sans code</span>
              <span>🌍 Appels Maroc & International</span>
              <span>🛡️ Sécurité Enterprise</span>
            </div>
          </div>

          {/* Right Column: Glassmorphism Waitlist Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-emerald-400/40 via-white/15 to-transparent shadow-2xl shadow-emerald-950/50">
              <div className="rounded-3xl bg-[#0B111E]/95 backdrop-blur-xl p-7 sm:p-9">
                {status === 'calling' ? (
                  <div className="py-8 text-center space-y-5">
                    <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
                      <span className="absolute inset-0 rounded-full bg-emerald-500/25 animate-ping" />
                      <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950">
                        <svg className="w-8 h-8 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        ✓ Inscription Confirmée
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white">
                        Votre téléphone sonne !
                      </h2>
                      <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                        Notre assistant IA appelle <strong className="text-white">{phone}</strong> pour souhaiter la bienvenue à{' '}
                        <strong className="text-emerald-400">{name}</strong> ({company}) dans notre système.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300">
                      Décrochez maintenant pour tester la qualité vocale en direct.
                    </div>

                    <button
                      onClick={() => {
                        setStatus('idle');
                        setName('');
                        setCompany('');
                        setPhone('');
                      }}
                      className="text-xs text-slate-400 hover:text-white underline underline-offset-4 transition cursor-pointer"
                    >
                      Inscrire un autre collaborateur
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-xl sm:text-2xl font-bold text-white">
                          Rejoindre la Waiting List VIP
                        </h2>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                          14 places restantes
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm mt-1.5">
                        Remplissez vos infos : notre IA vous appelle instantanément pour valider votre accès.
                      </p>
                    </div>

                    <form onSubmit={handleJoinWaitlist} className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex: Youssef Benali"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-300 mb-1.5">
                            Nom de l’entreprise *
                          </label>
                          <input
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Ex: Atlas Tech SARL"
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-300 mb-1.5">
                            Secteur d’activité
                          </label>
                          <select
                            value={sector}
                            onChange={(e) => setSector(e.target.value)}
                            className="w-full px-3.5 py-3 rounded-xl bg-[#11192A] border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400 transition"
                          >
                            <option value="B2B / SaaS">B2B / SaaS</option>
                            <option value="Immobilier">Immobilier</option>
                            <option value="E-commerce">E-commerce</option>
                            <option value="Clinique / Santé">Clinique / Santé</option>
                            <option value="Agence / Services">Agence / Services</option>
                            <option value="Autre">Autre</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Numéro de téléphone (avec indicatif pays) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+212612345678"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
                        />
                      </div>

                      {status === 'error' && (
                        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                          {errorMsg}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 hover:from-emerald-400 hover:to-cyan-300 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                      >
                        {loading ? (
                          <>
                            <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                            Lancement de votre appel de bienvenue...
                          </>
                        ) : (
                          <>
                            Rejoindre & Recevoir l’Appel IA Maintenant →
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-center text-slate-500">
                        En cliquant, vous acceptez de recevoir un appel vocal automatisé de bienvenue sur le numéro indiqué.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
