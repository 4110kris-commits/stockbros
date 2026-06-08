import { useState } from "react";
import { supabase } from "../lib/supabase";

const css = `
  .lc-wrap{padding:24px 16px;max-width:500px;margin:0 auto;}
  .lc-title{font-family:var(--font-display);font-size:32px;letter-spacing:2px;margin-bottom:4px;}
  .lc-sub{font-size:11px;color:var(--muted);margin-bottom:24px;}
  .lc-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;margin-bottom:14px;}
  .lc-card-title{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:14px;font-weight:600;}
  .lc-row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);}
  .lc-row:last-child{border-bottom:none;}
  .lc-lbl{font-size:13px;font-weight:500;}
  .lc-desc{font-size:10px;color:var(--muted);margin-top:2px;}
  .lc-input{background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:7px 10px;color:var(--text);font-size:13px;width:90px;outline:none;text-align:center;-webkit-appearance:none;}
  .lc-input:focus{border-color:var(--accent);}
  .lc-select{background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:7px 10px;color:var(--text);font-size:12px;outline:none;cursor:pointer;}
  .lc-toggle{width:42px;height:24px;border-radius:12px;background:var(--dim);border:none;cursor:pointer;position:relative;transition:background 0.2s;flex-shrink:0;}
  .lc-toggle.on{background:var(--accent);}
  .lc-toggle::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:white;transition:transform 0.2s;}
  .lc-toggle.on::after{transform:translateX(18px);}
  .lc-name-input{width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:12px 14px;color:var(--text);font-size:15px;outline:none;margin-bottom:14px;-webkit-appearance:none;}
  .lc-name-input:focus{border-color:var(--accent);}
  .lc-btn{width:100%;padding:14px;border-radius:12px;background:var(--accent);color:var(--accent-on);font-size:15px;font-weight:700;border:none;cursor:pointer;margin-top:8px;}
  .lc-btn:disabled{background:var(--dim);color:var(--muted);}
  .lc-error{background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.3);color:var(--red);border-radius:8px;padding:10px 14px;font-size:12px;margin-bottom:12px;}
  .lc-success{background:var(--accent-dim);border:1px solid var(--accent-border);color:var(--accent);border-radius:12px;padding:20px;text-align:center;}
  .invite-code{font-family:var(--font-mono);font-size:28px;font-weight:700;color:var(--accent);letter-spacing:4px;margin:10px 0;}
`;

export default function LeagueCreate({ user, onLeagueJoined }) {
  const [name, setName] = useState("");
  const [rules, setRules] = useState({
    season_length: 12, starting_bankroll: 100000, playoff_size: 4,
    max_trades: 5, min_holdings: 3, max_single_pct: 30, sector_cap: 40,
    short_selling: false, crypto_allowed: true, penny_stocks: false,
    commissioner_veto: true, scoring: "pct_gain", profit_bonus: 20,
    playoff_seeding: "combined", trading_window: "Mon-Fri",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);

  const toggle = k => setRules(r => ({ ...r, [k]: !r[k] }));
  const setNum = (k, v) => setRules(r => ({ ...r, [k]: Number(v) }));
  const setStr = (k, v) => setRules(r => ({ ...r, [k]: v }));

  const create = async () => {
    if (!name.trim()) return setError("League name is required");
    setLoading(true); setError("");
    try {
      const { data: league, error: le } = await supabase.from("leagues").insert({
        name, commissioner_id: user.id,
        season_length: rules.season_length,
        starting_bankroll: rules.starting_bankroll,
        playoff_size: rules.playoff_size,
        rules,
      }).select().single();
      if (le) throw le;
      await supabase.from("league_members").insert({
        league_id: league.id, user_id: user.id, cash: rules.starting_bankroll,
      });
      setCreated(league);
      onLeagueJoined(league);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  if (created) return (
    <>
      <style>{css}</style>
      <div className="lc-wrap">
        <div className="lc-success">
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>League Created!</div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>Share this invite code with your friends</div>
          <div className="invite-code">{created.invite_code}</div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>They enter this code to join {created.name}</div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div className="lc-wrap">
        <div className="lc-title">CREATE LEAGUE</div>
        <div className="lc-sub">Set your rules · Invite your friends</div>
        {error && <div className="lc-error">{error}</div>}

        <div className="lc-card">
          <div className="lc-card-title">⚙️ League Name</div>
          <input className="lc-name-input" placeholder="e.g. Wall Street Wolves" value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div className="lc-card">
          <div className="lc-card-title">⚙️ League Setup</div>
          {[
            { lbl: "Season Length", desc: "Weeks", k: "season_length", type: "num" },
            { lbl: "Starting Bankroll", desc: "Fake $ per player", k: "starting_bankroll", type: "num" },
            { lbl: "Playoff Teams", desc: "Teams that qualify", k: "playoff_size", type: "sel", opts: ["4", "6", "8"] },
          ].map(r => (
            <div key={r.k} className="lc-row">
              <div><div className="lc-lbl">{r.lbl}</div><div className="lc-desc">{r.desc}</div></div>
              {r.type === "num" && <input type="number" className="lc-input" value={rules[r.k]} onChange={e => setNum(r.k, e.target.value)} />}
              {r.type === "sel" && <select className="lc-select" value={rules[r.k]} onChange={e => setStr(r.k, e.target.value)}>{r.opts.map(o => <option key={o}>{o}</option>)}</select>}
            </div>
          ))}
        </div>

        <div className="lc-card">
          <div className="lc-card-title">🔀 Trading Rules</div>
          {[
            { lbl: "Short Selling", desc: "Allow shorting stocks", k: "short_selling" },
            { lbl: "Crypto Allowed", desc: "BTC, ETH, etc.", k: "crypto_allowed" },
            { lbl: "Penny Stocks", desc: "Under $5", k: "penny_stocks" },
            { lbl: "Commissioner Veto", desc: "Reject trades", k: "commissioner_veto" },
          ].map(r => (
            <div key={r.k} className="lc-row">
              <div><div className="lc-lbl">{r.lbl}</div><div className="lc-desc">{r.desc}</div></div>
              <button className={`lc-toggle${rules[r.k] ? " on" : ""}`} onClick={() => toggle(r.k)} />
            </div>
          ))}
        </div>

        <div className="lc-card">
          <div className="lc-card-title">📏 Limits</div>
          {[
            { lbl: "Max Trades / Week", desc: "Per player", k: "max_trades", type: "num" },
            { lbl: "Min Holdings", desc: "Must hold at least X", k: "min_holdings", type: "num" },
            { lbl: "Max Single Stock %", desc: "Max concentration", k: "max_single_pct", type: "num" },
            { lbl: "Sector Cap %", desc: "Max in one sector", k: "sector_cap", type: "num" },
          ].map(r => (
            <div key={r.k} className="lc-row">
              <div><div className="lc-lbl">{r.lbl}</div><div className="lc-desc">{r.desc}</div></div>
              <input type="number" className="lc-input" value={rules[r.k]} onChange={e => setNum(r.k, e.target.value)} />
            </div>
          ))}
        </div>

        <button className="lc-btn" onClick={create} disabled={loading}>
          {loading ? "Creating..." : "Create League 🚀"}
        </button>
      </div>
    </>
  );
}