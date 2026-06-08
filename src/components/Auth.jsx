import { useState } from "react";
import { supabase } from "../lib/supabase";

const css = `
  .auth-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100dvh;padding:24px;background:var(--bg);}
  .auth-card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:32px 24px;width:100%;max-width:400px;}
  .auth-logo{font-family:var(--font-display);font-size:36px;letter-spacing:3px;color:var(--accent);text-align:center;margin-bottom:4px;}
  .auth-sub{font-size:11px;color:var(--muted);text-align:center;letter-spacing:2px;text-transform:uppercase;margin-bottom:32px;}
  .auth-title{font-size:20px;font-weight:600;margin-bottom:20px;text-align:center;}
  .auth-input{width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:12px 14px;color:var(--text);font-size:14px;outline:none;margin-bottom:12px;-webkit-appearance:none;}
  .auth-input:focus{border-color:var(--accent);}
  .auth-btn{width:100%;padding:13px;border-radius:10px;background:var(--accent);color:var(--accent-on);font-size:15px;font-weight:700;border:none;cursor:pointer;margin-top:4px;}
  .auth-btn:active{opacity:0.85;}
  .auth-switch{text-align:center;margin-top:16px;font-size:13px;color:var(--muted);}
  .auth-switch span{color:var(--accent);cursor:pointer;font-weight:600;}
  .auth-error{background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.3);color:var(--red);border-radius:8px;padding:10px 14px;font-size:12px;margin-bottom:12px;}
  .auth-mascot{display:flex;justify-content:center;margin-bottom:16px;}
`;

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onAuth(data.user);
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user) {
          await supabase.from("profiles").insert({
            id: data.user.id,
            username,
            avatar_initials: username.slice(0, 2).toUpperCase(),
          });
          onAuth(data.user);
        }
      }
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{css}</style>
      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-logo">StockBros</div>
          <div className="auth-sub">Fantasy Investing</div>
          <div className="auth-mascot">
            <svg width="80" height="95" viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
              <rect x="34" y="78" width="52" height="52" rx="10" fill="#2563eb"/>
              <polygon points="60,84 52,78 68,78" fill="#1d4ed8"/>
              <polygon points="60,84 56,100 60,104 64,100" fill="#f5a623"/>
              <polygon points="57,82 63,82 61,88 59,88" fill="#f5a623"/>
              <rect x="10" y="88" width="26" height="11" rx="5" fill="#fbbf7a" transform="rotate(-15,23,93)"/>
              <rect x="6" y="75" width="26" height="17" rx="4" fill="#059669"/>
              <rect x="8" y="77" width="22" height="13" rx="3" fill="#047857"/>
              <text x="19" y="87" textAnchor="middle" fontSize="8" fill="#004d35" fontWeight="bold" fontFamily="Arial">$$$</text>
              <rect x="84" y="88" width="26" height="11" rx="5" fill="#fbbf7a" transform="rotate(15,97,93)"/>
              <circle cx="108" cy="92" r="7" fill="#fbbf7a"/>
              <rect x="52" y="62" width="16" height="18" rx="4" fill="#fbbf7a"/>
              <ellipse cx="60" cy="50" rx="26" ry="26" fill="#fbbf7a"/>
              <rect x="36" y="24" width="48" height="14" rx="7" fill="#92400e"/>
              <ellipse cx="45" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(-10,45,20)"/>
              <ellipse cx="60" cy="17" rx="6" ry="9" fill="#92400e"/>
              <ellipse cx="75" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(10,75,20)"/>
              <rect x="37" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
              <rect x="64" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
              <line x1="55" y1="49" x2="64" y2="49" stroke="#1e293b" strokeWidth="2"/>
              <line x1="37" y1="49" x2="32" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
              <line x1="82" y1="49" x2="87" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
              <path d="M50 63 Q62 71 73 63" stroke="#c2410c" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <ellipse cx="40" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.3"/>
              <ellipse cx="80" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.3"/>
              <rect x="39" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
              <rect x="65" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
              <ellipse cx="47" cy="138" rx="10" ry="4" fill="#1e293b"/>
              <ellipse cx="73" cy="138" rx="10" ry="4" fill="#1e293b"/>
              <polyline points="42,112 50,104 57,108 70,96" stroke="#059669" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="auth-title">{mode === "login" ? "Welcome Back" : "Create Account"}</div>
          {error && <div className="auth-error">{error}</div>}
          {mode === "signup" && (
            <input className="auth-input" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          )}
          <input className="auth-input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="auth-input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="auth-btn" onClick={handle} disabled={loading}>
            {loading ? "..." : mode === "login" ? "Sign In" : "Sign Up"}
          </button>
          <div className="auth-switch">
            {mode === "login" ? (
              <>No account? <span onClick={() => setMode("signup")}>Sign up</span></>
            ) : (
              <>Have an account? <span onClick={() => setMode("login")}>Sign in</span></>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
