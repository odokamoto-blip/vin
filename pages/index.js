import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Home() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // 起動時にlocalStorageの合言葉で再認証
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('vin-pass') : null;
    if (saved) {
      verify(saved).then((ok) => {
        if (ok) setAuthed(true);
        else localStorage.removeItem('vin-pass');
        setChecking(false);
      });
    } else {
      setChecking(false);
    }
  }, []);

  async function verify(pass) {
    try {
      const r = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass }),
      });
      return r.ok;
    } catch {
      return false;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const ok = await verify(password);
    if (ok) {
      localStorage.setItem('vin-pass', password);
      setAuthed(true);
    } else {
      setError('合言葉が違うようです');
    }
    setSubmitting(false);
  }

  if (checking) {
    return (
      <>
        <Head><title>VIN</title></Head>
        <div style={loadingStyle}>Chargement...</div>
      </>
    );
  }

  if (!authed) {
    return (
      <>
        <Head>
          <title>VIN — Famille</title>
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Shippori+Mincho:wght@400;500&family=JetBrains+Mono:wght@300;400&display=swap" rel="stylesheet" />
        </Head>
        <div style={gateStyle}>
          <div style={gateInnerStyle}>
            <div style={logoStyle}>
              V<span style={dotStyle}></span>I<span style={dotStyle}></span>N
            </div>
            <div style={taglineStyle}>─ Famille Privée ─</div>
            <div style={welcomeStyle}>
              ようこそ、ワインの学習帖へ。<br />
              家族の合言葉を入れてください。
            </div>
            <form onSubmit={handleSubmit} style={formStyle}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="合言葉"
                style={inputStyle}
                autoFocus
              />
              {error && <div style={errorStyle}>{error}</div>}
              <button type="submit" disabled={submitting || !password} style={btnStyle}>
                {submitting ? 'Vérification...' : '入る'}
              </button>
            </form>
            <div style={footerStyle}>
              家族の誰かに合言葉を聞いてください。
            </div>
          </div>
        </div>
      </>
    );
  }

  // 認証成功後：iframeでアプリ本体を表示
  return (
    <>
      <Head>
        <title>VIN — ワイン学習帖</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>
      <iframe
        src="/app.html"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          border: 'none',
        }}
        title="VIN App"
      />
    </>
  );
}

// ─── styles ─────────────────────────────────────────
const loadingStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  fontFamily: "'Cormorant Garamond', serif",
  fontStyle: 'italic',
  color: '#5a1a2b',
  background: '#faf6ee',
};

const gateStyle = {
  minHeight: '100vh',
  background: '#faf6ee',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px',
  position: 'relative',
  overflow: 'hidden',
};

const gateInnerStyle = {
  width: '100%',
  maxWidth: '420px',
  textAlign: 'center',
  position: 'relative',
  zIndex: 2,
};

const logoStyle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontSize: '64px',
  fontWeight: 300,
  letterSpacing: '0.3em',
  color: '#5a1a2b',
  lineHeight: 1,
  marginBottom: '12px',
};

const dotStyle = {
  display: 'inline-block',
  width: '6px',
  height: '6px',
  background: '#b8965a',
  borderRadius: '50%',
  verticalAlign: 'middle',
  margin: '0 4px 22px',
};

const taglineStyle = {
  fontSize: '11px',
  letterSpacing: '0.4em',
  color: '#4a3f38',
  textTransform: 'uppercase',
  fontFamily: "'JetBrains Mono', monospace",
  fontWeight: 300,
  marginBottom: '40px',
};

const welcomeStyle = {
  fontFamily: "'Shippori Mincho', serif",
  fontSize: '15px',
  lineHeight: 1.8,
  color: '#4a3f38',
  marginBottom: '32px',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  marginBottom: '32px',
};

const inputStyle = {
  width: '100%',
  background: '#faf6ee',
  border: '1px solid rgba(58, 30, 20, 0.25)',
  padding: '14px 16px',
  fontFamily: "'Shippori Mincho', serif",
  fontSize: '16px',
  color: '#1a1410',
  textAlign: 'center',
  letterSpacing: '0.1em',
  outline: 'none',
  borderRadius: '2px',
};

const errorStyle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontStyle: 'italic',
  color: '#c4838f',
  fontSize: '14px',
};

const btnStyle = {
  background: '#5a1a2b',
  color: '#f4ede1',
  border: 'none',
  padding: '16px',
  fontFamily: "'Cormorant Garamond', serif",
  fontStyle: 'italic',
  fontSize: '18px',
  letterSpacing: '0.1em',
  cursor: 'pointer',
  transition: 'background 0.3s',
};

const footerStyle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontStyle: 'italic',
  fontSize: '13px',
  color: '#7a6f68',
};
