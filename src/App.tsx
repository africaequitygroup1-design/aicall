import React, { useState } from 'react';

interface Contact {
  name: string;
  phone: string;
}

export default function App() {
  const [singleName, setSingleName] = useState('Hamza');
  const [singlePhone, setSinglePhone] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [firstMessage, setFirstMessage] = useState(
    'Bonjour {{name}}, je vous appelle suite à votre demande. Avez-vous 30 secondes ?'
  );
  const [systemPrompt, setSystemPrompt] = useState(
    'Tu es un assistant commercial professionnel et chaleureux. Ton objectif est de qualifier le client {{name}} et de lui proposer un rendez-vous téléphonique demain. Sois bref, naturel et poli.'
  );
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter(Boolean);
      const parsed: Contact[] = lines.slice(1).map((line) => {
        const [name, phone] = line.split(',').map((s) => s.trim());
        return { name: name || 'Client', phone };
      }).filter((c) => c.phone?.startsWith('+'));
      setContacts(parsed);
    };
    reader.readAsText(file);
  };

  const triggerCalls = async (targetList: Contact[]) => {
    if (targetList.length === 0) return alert('Zid numéro format +212... / +33... / +1...');
    setLoading(true);
    try {
      const res = await fetch('/api/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contacts: targetList,
          systemPrompt,
          firstMessage,
        }),
      });
      const data = await res.json();
      if (data.calls) setLogs((prev) => [...data.calls, ...prev]);
      else alert(data.error || 'Erreur');
    } catch (e) {
      alert('Erreur réseau');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex justify-between items-center border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-emerald-400">AI Voice Caller — MVP</h1>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full">
            Ready to Call
          </span>
        </header>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
          <h2 className="font-semibold text-lg">1. Script & Sawt dyal l-AI</h2>
          <div>
            <label className="text-xs text-slate-400">J-joumla l-oula (First Message)</label>
            <input
              value={firstMessage}
              onChange={(e) => setFirstMessage(e.target.value)}
              className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">Ta3limat (System Prompt)</label>
            <textarea
              rows={3}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
            <h2 className="font-semibold text-lg">2. Test Sri3 (Numéro Wahd)</h2>
            <input
              placeholder="Smiya (ex: Hamza)"
              value={singleName}
              onChange={(e) => setSingleName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm"
            />
            <input
              placeholder="Numéro (+2126... / +336... / +1...)"
              value={singlePhone}
              onChange={(e) => setSinglePhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm"
            />
            <button
              disabled={loading}
              onClick={() => triggerCalls([{ name: singleName, phone: singlePhone }])}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-2.5 rounded-lg transition"
            >
              {loading ? 'Kay-tassel...' : 'Tassel Daba (Live Call)'}
            </button>
          </div>

          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
            <h2 className="font-semibold text-lg">3. Campagne Database (CSV)</h2>
            <p className="text-xs text-slate-400">Upload fichier CSV fih columns: <code>name,phone</code></p>
            <input
              type="file"
              accept=".csv"
              onChange={handleCsvUpload}
              className="w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-800 file:text-emerald-400"
            />
            {contacts.length > 0 && (
              <p className="text-xs text-emerald-400">{contacts.length} numéros wajdin</p>
            )}
            <button
              disabled={loading || contacts.length === 0}
              onClick={() => triggerCalls(contacts)}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white font-bold py-2.5 rounded-lg transition"
            >
              Lanci l-Campagne ({contacts.length})
            </button>
          </div>
        </div>

        {logs.length > 0 && (
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
            <h3 className="font-semibold mb-3">Appels Lancés</h3>
            <div className="space-y-2 text-sm">
              {logs.map((l, i) => (
                <div key={i} className="flex justify-between bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span>{l.phone}</span>
                  <span className="text-emerald-400">{l.status} ({l.callId?.slice(0, 8)}...)</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
