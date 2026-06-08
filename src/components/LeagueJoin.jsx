import { useState } from "react";
import { supabase } from "../lib/supabase";

const css = `
  .lj-wrap{padding:24px 16px;max-width:500px;margin:0 auto;}
  .lj-title{font-family:var(--font-display);font-size:32px;letter-spacing:2px;margin-bottom:4px;}
  .lj-sub{font-size:11px;color:var(--muted);margin-bottom:24px;}
  .lj-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:24px;margin-bottom:14px;text-align:center;}
  .lj-input{width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:16px 14px;color:var(--accent);font-size:24px;font-family:var(--font-mono);font-weight:700;outline:none;text-align:center;letter-spacing:6px;text-transform:uppercase;margin-bottom:16px;-webkit-appearance:none;}
  .lj-input:focus{border-color:var(--accent);}
  .lj-btn{width:100%;padding:14px;border-radius:12px;background:var(--accent);color:var(--accent-on);font-size:15px;font-weight:700;border:none;cursor:pointer;}
  .lj-btn:disabled{background:var(--dim);color:var(--muted);}
  .lj-error{background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.3);color:var(--red);border-radius:8px;padding:10px 14px;font-size:12px;margin-bottom:12px;}
  .lj-league-preview{background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:16px;margin-bottom:16px;text-align:left;}
  .lj-league-name{font-size:18px;font-weight:700;margin-bottom:4px;}
  .lj-league-meta{font-size:12px;color:var(--muted);}
`;

export default function LeagueJoin({ user, onLeagueJoined }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);

  const lookup = async () => {
    if (!code.trim()) return;
    setLoading(true); setError("");
    try {
      const { data, error } = await supabase
        .from("leagues")
        .select("*")
        .eq("invite_code", code.toLowerCase().trim())
        .single();
      if (error || !data) throw new Error("League not found — check your invite code");
      setPreview(data);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const join = async () => {
    setLoading(true); setError("");
    try {
      const { error } = await supabase.from("league_members").insert({
        league_id: preview.id,
        user_id: user.id,
        cash: preview.starting_bankroll,
      });
      if (error) throw error;
      onLeagueJoined(preview);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{css}</style>
      <div className="lj-wrap">
        <div className="lj-title">JOIN LEAGUE</div>
        <div className="lj-sub">Enter your invite code to join a league</div>
        {error && <div className="lj-error">{error}</div>}

        <div className="lj-card">
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎟️</div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>
            Ask your commissioner for the invite code
          </div>
          <input
            className="lj-input"
            placeholder="ABC123"
            value={code}
            onChange={e => setCode(e.target.value)}
            maxLength={8}
          />
          {!preview && (
            <button className="lj-btn" onClick={lookup} disabled={loading || !code.trim()}>
              {loading ? "Looking up..." : "Find League"}
            </button>
          )}
        </div>

        {preview && (
          <>
            <div className="lj-league-preview">
              <div className="lj-league-name">{preview.name}</div>
              <div className="lj-league-meta">
                {preview.season_length} week season · 
                ${Number(preview.starting_bankroll).toLocaleString()} starting bankroll · 
                Top {preview.playoff_size} make playoffs
              </div>
            </div>
            <button className="lj-btn" onClick={join} disabled={loading}>
              {loading ? "Joining..." : `Join ${preview.name} 🚀`}
            </button>
          </>
        )}
      </div>
    </>
  );
}
