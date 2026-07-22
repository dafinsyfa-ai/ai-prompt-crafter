import { useState } from 'react'

function App() {
  const [role, setRole] = useState('Senior Copywriter')
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('Professional & Persuasive')
  const [copied, setCopied] = useState(false)

  const generatedPrompt = topic.trim()
    ? `You are a world-class ${role}. Your task is to write a high-converting output about: "${topic}".\n\nPlease ensure the tone of voice is strictly ${tone}, engaging, and tailored for a global audience. Structure the response clearly with headings and actionable bullet points.`
    : 'Isi topik kamu di atas untuk merakit AI Prompt...'

  const handleCopy = () => {
    if (!topic.trim()) return
    navigator.clipboard.writeText(generatedPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // FUNGSI BARU: Langsung Buka ChatGPT dengan Prompt Terisi
  const handleOpenChatGPT = () => {
    if (!topic.trim()) return
    const encodedPrompt = encodeURIComponent(generatedPrompt)
    window.open(`https://chatgpt.com/?q=${encodedPrompt}`, '_blank')
  }

  // FUNGSI BARU: Langsung Buka Claude AI
  const handleOpenClaude = () => {
    if (!topic.trim()) return
    const encodedPrompt = encodeURIComponent(generatedPrompt)
    window.open(`https://claude.ai/new?q=${encodedPrompt}`, '_blank')
  }

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto', background: '#1e293b', padding: '30px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', border: '1px solid #334155' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#38bdf8', fontSize: '28px', margin: '0 0 8px 0' }}>⚡ AI Prompt Crafter Pro</h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>Rakit Prompt & Directly Send to AI in 1-Click</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#cbd5e1' }}>1. Pilih Peran AI (Role):</label>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#0f172a', color: '#fff', border: '1px solid #475569', fontSize: '14px' }}
          >
            <option value="Senior Copywriter">Senior Copywriter (Spesialis Iklan)</option>
            <option value="Expert Full-Stack Developer">Expert Developer (Spesialis Koding)</option>
            <option value="Social Media Growth Strategist">Social Media Strategist (Spesialis Konten Viral)</option>
            <option value="Startup Business Consultant">Startup Business Consultant (Pakar Bisnis)</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#cbd5e1' }}>2. Masukkan Topik / Masalah Utama:</label>
          <input 
            type="text" 
            placeholder="Contoh: Strategi jualan kopi susu lewat TikTok Ads..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '8px', background: '#0f172a', color: '#fff', border: '1px solid #475569', fontSize: '14px' }}
          />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#cbd5e1' }}>3. Gaya Bahasa (Tone of Voice):</label>
          <select 
            value={tone} 
            onChange={(e) => setTone(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#0f172a', color: '#fff', border: '1px solid #475569', fontSize: '14px' }}
          >
            <option value="Professional & Persuasive">Professional & Persuasive (Serius & Meyakinkan)</option>
            <option value="Casual & Friendly">Casual & Friendly (Santai & Ramah)</option>
            <option value="Direct & Minimalist">Direct & Minimalist (Singkat, Padat, Jelas)</option>
            <option value="Creative & Storytelling">Creative & Storytelling (Kreatif Berbaris Cerita)</option>
          </select>
        </div>

        <div style={{ background: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #38bdf8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <span style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 'bold' }}>RESULT PROMPT</span>
            
            <button 
              onClick={handleCopy}
              disabled={!topic.trim()}
              style={{
                background: copied ? '#22c55e' : '#334155',
                color: '#fff',
                border: '1px solid #475569',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 'bold',
                cursor: topic.trim() ? 'pointer' : 'not-allowed',
                opacity: topic.trim() ? 1 : 0.5
              }}
            >
              {copied ? '✓ Copied!' : '📋 Copy Text'}
            </button>
          </div>

          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: topic.trim() ? '#e2e8f0' : '#64748b', fontSize: '14px', margin: '0 0 20px 0', fontFamily: 'monospace' }}>
            {generatedPrompt}
          </pre>

          {/* TOMBOL LAUNCHER KE CHATGPT / CLAUDE */}
          <div style={{ display: 'flex', gap: '10px', paddingTop: '15px', borderTop: '1px solid #1e293b' }}>
            <button
              onClick={handleOpenChatGPT}
              disabled={!topic.trim()}
              style={{
                flex: 1,
                background: '#10a37f', // Warna khas ChatGPT
                color: '#fff',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '13px',
                cursor: topic.trim() ? 'pointer' : 'not-allowed',
                opacity: topic.trim() ? 1 : 0.4
              }}
            >
              🚀 Launch to ChatGPT
            </button>

            <button
              onClick={handleOpenClaude}
              disabled={!topic.trim()}
              style={{
                flex: 1,
                background: '#d97706', // Warna khas Claude AI
                color: '#fff',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '13px',
                cursor: topic.trim() ? 'pointer' : 'not-allowed',
                opacity: topic.trim() ? 1 : 0.4
              }}
            >
              🤖 Launch to Claude
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}

export default App