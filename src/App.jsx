import { useState, useEffect, useRef } from "react";
import { supabase } from "./lib/supabase";
import Auth from "./components/Auth";
import LeagueCreate from "./components/LeagueCreate";
import LeagueJoin from "./components/LeagueJoin";
import { useStocks } from "./hooks/useStocks";
import { takeSnapshot, getSnapshots, getLeagueStandings } from "./hooks/useSnapshots";

// ── Mascot SVGs ─────────────────────────────────────────────────────────────
const MascotHype = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    <g opacity="0.9">
      <rect x="8" y="8" width="22" height="13" rx="3" fill="#00e5a0" opacity="0.85"/>
      <text x="19" y="18.5" textAnchor="middle" fontSize="7" fill="#004d35" fontWeight="bold" fontFamily="Arial">$$$</text>
      <rect x="88" y="4" width="22" height="13" rx="3" fill="#00e5a0" opacity="0.85"/>
      <text x="99" y="14.5" textAnchor="middle" fontSize="7" fill="#004d35" fontWeight="bold" fontFamily="Arial">$$$</text>
      <rect x="48" y="2" width="18" height="11" rx="2" fill="#f5a623" opacity="0.8"/>
      <text x="57" y="11" textAnchor="middle" fontSize="6" fill="#5a3800" fontWeight="bold" fontFamily="Arial">$$</text>
    </g>
    <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
    <rect x="34" y="78" width="52" height="52" rx="10" fill="#2563eb"/>
    <polygon points="60,84 52,78 68,78" fill="#1d4ed8"/>
    <polygon points="60,84 56,100 60,104 64,100" fill="#f5a623"/>
    <polygon points="57,82 63,82 61,88 59,88" fill="#f5a623"/>
    <rect x="14" y="58" width="22" height="11" rx="5" fill="#fbbf7a" transform="rotate(-50,25,63)"/>
    <rect x="84" y="58" width="22" height="11" rx="5" fill="#fbbf7a" transform="rotate(50,95,63)"/>
    <circle cx="18" cy="50" r="8" fill="#fbbf7a"/>
    <circle cx="102" cy="50" r="8" fill="#fbbf7a"/>
    <rect x="52" y="62" width="16" height="18" rx="4" fill="#fbbf7a"/>
    <ellipse cx="60" cy="50" rx="26" ry="26" fill="#fbbf7a"/>
    <ellipse cx="60" cy="26" rx="24" ry="10" fill="#92400e"/>
    <rect x="36" y="24" width="48" height="12" rx="6" fill="#92400e"/>
    <ellipse cx="45" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(-15,45,20)"/>
    <ellipse cx="60" cy="17" rx="6" ry="9" fill="#92400e"/>
    <ellipse cx="75" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(15,75,20)"/>
    <rect x="37" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
    <rect x="64" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
    <line x1="55" y1="49" x2="64" y2="49" stroke="#1e293b" strokeWidth="2"/>
    <line x1="37" y1="49" x2="32" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
    <line x1="82" y1="49" x2="87" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
    <path d="M47 62 Q60 75 73 62" stroke="#c2410c" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M49 62 Q60 73 71 62" fill="#ef4444" opacity="0.6"/>
    <rect x="52" y="61" width="7" height="5" rx="1" fill="white" opacity="0.9"/>
    <rect x="60" y="61" width="7" height="5" rx="1" fill="white" opacity="0.9"/>
    <ellipse cx="40" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.35"/>
    <ellipse cx="80" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.35"/>
    <rect x="39" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
    <rect x="65" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
    <ellipse cx="47" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <ellipse cx="73" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <polyline points="41,112 48,103 55,108 68,95" stroke="#00e5a0" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <polygon points="68,90 73,97 63,97" fill="#00e5a0"/>
  </svg>
);

const MascotPanic = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    <g opacity="0.85">
      <polyline points="20,8 20,24 30,24" stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <polygon points="15,24 25,30 25,18" fill="#ef4444"/>
      <polyline points="90,5 90,21 100,21" stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <polygon points="85,21 95,27 95,15" fill="#ef4444"/>
    </g>
    <ellipse cx="26" cy="42" rx="3" ry="5" fill="#60a5fa" opacity="0.7" transform="rotate(20,26,42)"/>
    <ellipse cx="96" cy="38" rx="2.5" ry="4" fill="#60a5fa" opacity="0.7" transform="rotate(-20,96,38)"/>
    <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
    <rect x="34" y="78" width="52" height="52" rx="10" fill="#dc2626"/>
    <polygon points="60,84 52,78 68,78" fill="#b91c1c"/>
    <polygon points="60,84 54,97 60,100 66,97" fill="#f5a623" transform="rotate(8,60,90)"/>
    <polygon points="57,82 63,82 62,88 58,88" fill="#f5a623" transform="rotate(8,60,85)"/>
    <rect x="10" y="40" width="28" height="11" rx="5" fill="#fbbf7a" transform="rotate(-30,24,46)"/>
    <rect x="82" y="40" width="28" height="11" rx="5" fill="#fbbf7a" transform="rotate(30,96,46)"/>
    <circle cx="13" cy="34" r="8" fill="#fbbf7a"/>
    <circle cx="107" cy="34" r="8" fill="#fbbf7a"/>
    <rect x="52" y="62" width="16" height="18" rx="4" fill="#fbbf7a"/>
    <ellipse cx="60" cy="50" rx="26" ry="26" fill="#fbbf7a"/>
    <rect x="36" y="24" width="48" height="12" rx="6" fill="#92400e"/>
    <ellipse cx="42" cy="19" rx="8" ry="10" fill="#92400e" transform="rotate(-25,42,19)"/>
    <ellipse cx="60" cy="16" rx="6" ry="9" fill="#92400e"/>
    <ellipse cx="77" cy="22" rx="9" ry="8" fill="#92400e" transform="rotate(30,77,22)"/>
    <path d="M38 26 Q30 15 36 10" stroke="#92400e" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <path d="M82 26 Q90 12 86 7" stroke="#92400e" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <ellipse cx="46" cy="47" rx="9" ry="10" fill="white"/>
    <ellipse cx="74" cy="47" rx="9" ry="10" fill="white"/>
    <circle cx="46" cy="48" r="5" fill="#1e293b"/>
    <circle cx="74" cy="48" r="5" fill="#1e293b"/>
    <circle cx="44" cy="46" r="1.5" fill="white"/>
    <circle cx="72" cy="46" r="1.5" fill="white"/>
    <path d="M38 38 Q46 33 54 37" stroke="#92400e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M66 37 Q74 33 82 38" stroke="#92400e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="60" cy="64" rx="11" ry="9" fill="#1e293b"/>
    <ellipse cx="60" cy="62" rx="9" ry="6" fill="#ef4444" opacity="0.8"/>
    <rect x="53" y="57" width="5" height="5" rx="1" fill="white"/>
    <rect x="59" y="57" width="5" height="5" rx="1" fill="white"/>
    <ellipse cx="38" cy="58" rx="7" ry="5" fill="#f87171" opacity="0.45"/>
    <ellipse cx="82" cy="58" rx="7" ry="5" fill="#f87171" opacity="0.45"/>
    <rect x="39" y="126" width="16" height="12" rx="4" fill="#b91c1c"/>
    <rect x="65" y="126" width="16" height="12" rx="4" fill="#b91c1c"/>
    <ellipse cx="47" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <ellipse cx="73" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <polyline points="41,95 48,104 55,99 68,112" stroke="#ff6b6b" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <polygon points="68,117 73,110 63,110" fill="#ff6b6b"/>
  </svg>
);

const MascotDefault = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
    <rect x="34" y="78" width="52" height="52" rx="10" fill="#2563eb"/>
    <polygon points="60,84 52,78 68,78" fill="#1d4ed8"/>
    <polygon points="60,84 56,100 60,104 64,100" fill="#f5a623"/>
    <polygon points="57,82 63,82 61,88 59,88" fill="#f5a623"/>
    <rect x="10" y="88" width="26" height="11" rx="5" fill="#fbbf7a" transform="rotate(-15,23,93)"/>
    <rect x="6" y="75" width="26" height="17" rx="4" fill="#00e5a0"/>
    <rect x="8" y="77" width="22" height="13" rx="3" fill="#00c27a"/>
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
    <polyline points="42,112 50,104 57,108 70,96" stroke="#00e5a0" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Helpers ──────────────────────────────────────────────────────────────────
const fmt$ = n => "$" + Number(n).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtPct = n => (n>=0?"+":"")+Number(n).toFixed(2)+"%";

// ── CSS ───────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body,#root{height:100%;width:100%;}
body{background:var(--bg);color:var(--text);font-family:var(--font-body);overscroll-behavior:none;-webkit-tap-highlight-color:transparent;}
.app{display:flex;flex-direction:column;height:100dvh;overflow:hidden;}
.main-scroll{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:16px 16px calc(var(--nav-h) + var(--safe-bottom) + 16px);}
.bottom-nav{position:fixed;bottom:0;left:0;right:0;height:calc(var(--nav-h) + var(--safe-bottom));background:var(--nav-bg);backdrop-filter:blur(24px);border-top:1px solid var(--border);display:flex;align-items:flex-start;padding-top:8px;padding-bottom:var(--safe-bottom);z-index:200;}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:4px 0;position:relative;}
.nav-icon{font-size:20px;line-height:1;transition:transform 0.18s;}
.nav-label{font-size:9px;letter-spacing:0.5px;text-transform:uppercase;color:var(--muted);font-weight:600;}
.nav-item.active .nav-icon{transform:scale(1.18);}
.nav-item.active .nav-label{color:var(--accent);}
.nav-badge{position:absolute;top:-2px;right:calc(50% - 18px);background:var(--red);color:white;font-size:8px;font-weight:700;width:14px;height:14px;border-radius:50%;display:flex;align-items:center;justify-content:center;}
.sidebar-logo{display:none;}
.sidebar-user{display:none;}
.card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px;overflow:hidden;}
.card-sm{padding:12px;}
.card-title{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:12px;font-weight:600;}
.section-gap{margin-bottom:14px;}
.grid-stat{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.page-header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;padding-top:4px;}
.page-title{font-family:var(--font-display);font-size:32px;letter-spacing:2px;line-height:1;}
.page-sub{font-size:11px;color:var(--muted);margin-top:2px;}
.league-chip{background:var(--surface2);border:1px solid var(--border2);border-radius:20px;padding:5px 12px;font-size:10px;font-weight:600;color:var(--gold);white-space:nowrap;}
.stat-val{font-family:var(--font-mono);font-size:21px;font-weight:500;line-height:1.1;}
.stat-lbl{font-size:10px;color:var(--muted);margin-top:3px;}
.stat-chg{font-family:var(--font-mono);font-size:11px;margin-top:6px;}
.pos{color:var(--green);}.neg{color:var(--red);}
.mono{font-family:var(--font-mono);}
.text-muted{color:var(--muted);font-size:11px;}
.matchup-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:18px;position:relative;overflow:hidden;}
.matchup-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--accent),var(--gold));}
.matchup-teams{display:flex;align-items:center;justify-content:space-between;gap:12px;}
.m-player{text-align:center;flex:1;}
.m-avatar{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;margin:0 auto 6px;}
.m-avatar.me{background:var(--accent);color:var(--accent-on);box-shadow:0 0 20px var(--accent-dim);}
.m-avatar.opp{background:var(--surface2);color:var(--text);}
.m-name{font-size:12px;font-weight:600;}
.m-gain{font-family:var(--font-display);font-size:26px;letter-spacing:1px;margin-top:2px;}
.m-vs{font-family:var(--font-display);font-size:18px;color:var(--muted);letter-spacing:3px;}
.matchup-footer{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:12px;border-top:1px solid var(--border);}
.badge-green{background:var(--accent-dim);border:1px solid var(--accent-border);color:var(--accent);font-size:10px;padding:3px 9px;border-radius:20px;font-weight:700;}
.badge-gold{background:rgba(217,119,6,0.1);border:1px solid rgba(217,119,6,0.25);color:var(--gold);font-size:10px;padding:3px 9px;border-radius:20px;font-weight:700;}
.mini-chart{display:flex;align-items:flex-end;gap:5px;height:56px;margin-top:8px;}
.bar{flex:1;border-radius:3px 3px 0 0;background:var(--accent);opacity:0.45;}
.bar.last{opacity:1;}
.chart-labels{display:flex;gap:5px;margin-top:4px;}
.chart-lbl{flex:1;text-align:center;font-size:8px;color:var(--muted);font-family:var(--font-mono);}
.holding-row{display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border);gap:8px;}
.holding-row:last-child{border-bottom:none;}
.ticker-pill{background:var(--surface2);border:1px solid var(--border2);color:var(--accent);font-family:var(--font-mono);font-size:10px;padding:2px 7px;border-radius:4px;flex-shrink:0;}
.holding-left{display:flex;align-items:center;gap:8px;flex:1;min-width:0;}
.holding-name{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.holding-right{text-align:right;flex-shrink:0;}
.holding-val{font-family:var(--font-mono);font-size:13px;font-weight:500;}
.holding-chg{font-family:var(--font-mono);font-size:10px;margin-top:1px;}
.search-wrap{position:relative;margin-bottom:14px;}
.search-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:14px;pointer-events:none;}
.search-bar{width:100%;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:11px 12px 11px 36px;color:var(--text);font-size:14px;font-family:var(--font-body);outline:none;-webkit-appearance:none;}
.search-bar:focus{border-color:var(--accent);}
.market-row{display:flex;align-items:center;justify-content:space-between;padding:13px 0;border-bottom:1px solid var(--border);gap:8px;}
.market-row:last-child{border-bottom:none;}
.market-left{flex:1;min-width:0;}
.market-name{font-size:11px;color:var(--muted);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.market-right{display:flex;align-items:center;gap:10px;flex-shrink:0;}
.market-price{font-family:var(--font-mono);font-size:13px;text-align:right;}
.market-chg{font-family:var(--font-mono);font-size:10px;text-align:right;margin-top:1px;}
.trade-btn{padding:6px 13px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;border:1px solid var(--accent-border);background:var(--accent-dim);color:var(--accent);white-space:nowrap;}
.trade-btn:active{background:var(--accent);color:var(--accent-on);}
.standing-row{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--border);}
.standing-row:last-child{border-bottom:none;}
.rank-num{font-family:var(--font-mono);font-size:11px;color:var(--muted);width:18px;text-align:center;flex-shrink:0;}
.s-avatar{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0;}
.s-info{flex:1;min-width:0;}
.s-name{font-size:13px;font-weight:600;}
.s-record{font-family:var(--font-mono);font-size:10px;color:var(--muted);}
.s-right{text-align:right;flex-shrink:0;}
.s-val{font-family:var(--font-mono);font-size:12px;}
.s-ret{font-family:var(--font-mono);font-size:10px;margin-top:1px;}
.progress-bar{height:3px;background:var(--dim);border-radius:2px;overflow:hidden;margin-top:4px;}
.progress-fill{height:100%;border-radius:2px;}
.modal-overlay{position:fixed;inset:0;background:var(--overlay);backdrop-filter:blur(10px);z-index:500;display:flex;align-items:flex-end;justify-content:center;}
.modal{background:var(--surface);border:1px solid var(--border2);border-radius:24px 24px 0 0;padding:20px 20px calc(20px + var(--safe-bottom));width:100%;max-width:480px;}
.modal-handle{width:36px;height:4px;background:var(--border2);border-radius:2px;margin:0 auto 18px;}
.modal-title{font-family:var(--font-display);font-size:26px;letter-spacing:2px;margin-bottom:16px;}
.tabs{display:flex;gap:4px;background:var(--surface2);border-radius:10px;padding:3px;margin-bottom:14px;}
.tab{flex:1;padding:8px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;color:var(--muted);border:none;background:none;text-align:center;}
.tab.active-buy{background:var(--accent);color:var(--accent-on);}
.tab.active-sell{background:var(--red);color:white;}
.form-lbl{font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:6px;display:block;font-weight:600;}
.form-input{width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:12px 14px;color:var(--text);font-size:15px;font-family:var(--font-body);outline:none;-webkit-appearance:none;margin-bottom:14px;}
.form-input:focus{border-color:var(--accent);}
.trade-preview{background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:14px;}
.preview-row{display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;}
.preview-row:last-child{margin:8px 0 0;padding-top:8px;border-top:1px solid var(--border);font-weight:600;font-size:13px;}
.btn-full{width:100%;padding:14px;border-radius:12px;font-size:15px;font-weight:700;cursor:pointer;border:none;}
.btn-buy{background:var(--accent);color:var(--accent-on);}
.btn-sell{background:var(--red);color:white;}
.btn-ghost{background:var(--surface2);color:var(--muted);border:1px solid var(--border);margin-top:8px;font-size:14px;}
.toast{position:fixed;bottom:calc(var(--nav-h) + var(--safe-bottom) + 14px);left:50%;transform:translateX(-50%);background:var(--surface);border:1px solid var(--accent);border-radius:12px;padding:10px 18px;font-size:13px;z-index:999;white-space:nowrap;}
.chat-wrap{flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden;}
.chat-header{display:flex;align-items:center;gap:12px;padding:14px 16px 12px;border-bottom:1px solid var(--border);flex-shrink:0;}
.chat-back-btn{background:var(--surface2);border:1px solid var(--border);border-radius:10px;color:var(--accent);font-size:13px;font-weight:600;cursor:pointer;padding:8px 12px;flex-shrink:0;}
.chat-back-btn:active{background:var(--accent-dim);}
.chat-header-text{flex:1;min-width:0;}
.chat-messages{flex:1;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:10px;}
.msg-row{display:flex;gap:8px;align-items:flex-end;}
.msg-row.me{flex-direction:row-reverse;}
.msg-av{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;flex-shrink:0;}
.msg-bubble{max-width:74%;background:var(--surface2);border:1px solid var(--border);border-radius:16px;padding:9px 12px;border-bottom-left-radius:4px;font-size:13px;line-height:1.45;}
.msg-row.me .msg-bubble{background:var(--accent-dim);border-color:var(--accent-border);border-bottom-right-radius:4px;border-bottom-left-radius:16px;}
.msg-name{font-size:9px;font-weight:700;margin-bottom:3px;}
.msg-time{font-size:9px;color:var(--muted);margin-top:4px;}
.msg-gif{border-radius:10px;max-width:100%;max-height:170px;object-fit:cover;display:block;}
.gif-bubble{background:transparent!important;border:none!important;padding:0!important;}
.chat-input-area{flex-shrink:0;background:var(--bg);border-top:1px solid var(--border);padding:10px 12px calc(10px + var(--nav-h) + var(--safe-bottom));}
.chat-error{background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.3);color:var(--red);border-radius:8px;padding:8px 12px;font-size:12px;margin:0 12px 8px;}
.chat-empty{text-align:center;color:var(--muted);font-size:13px;padding:32px 16px;}
.chat-toolbar{display:flex;gap:6px;margin-bottom:8px;overflow-x:auto;scrollbar-width:none;}
.chat-toolbar::-webkit-scrollbar{display:none;}
.toolbar-btn{background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:5px 10px;font-size:12px;cursor:pointer;white-space:nowrap;flex-shrink:0;color:var(--text);}
.toolbar-btn.panel-open{border-color:var(--accent);background:var(--accent-dim);}
.chat-input-row{display:flex;gap:8px;align-items:flex-end;}
.chat-input{flex:1;background:var(--surface2);border:1px solid var(--border);border-radius:22px;padding:10px 14px;color:var(--text);font-size:14px;font-family:var(--font-body);outline:none;resize:none;max-height:100px;min-height:40px;line-height:1.4;}
.chat-input:focus{border-color:var(--accent);}
.send-btn{width:40px;height:40px;border-radius:50%;background:var(--accent);border:none;cursor:pointer;font-size:16px;color:var(--accent-on);flex-shrink:0;}
.send-btn:disabled{background:var(--dim);color:var(--muted);}
.picker-panel{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;margin-bottom:8px;}
.picker-title{font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:10px;font-weight:600;}
.emoji-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;}
.emoji-btn{background:var(--surface2);border:none;border-radius:8px;padding:7px;font-size:18px;cursor:pointer;text-align:center;}
.gif-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
.gif-item{border-radius:10px;overflow:hidden;cursor:pointer;aspect-ratio:16/9;position:relative;border:2px solid transparent;}
.gif-item:active{border-color:var(--accent);}
.gif-item img{width:100%;height:100%;object-fit:cover;display:block;}
.gif-label{position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,0.65);font-size:9px;text-align:center;padding:3px;color:white;}
.league-select-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100dvh;padding:24px;background:var(--bg);}
.league-select-card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:32px 24px;width:100%;max-width:400px;text-align:center;}
.ls-logo{font-family:var(--font-display);font-size:36px;letter-spacing:3px;color:var(--accent);margin-bottom:4px;}
.ls-sub{font-size:11px;color:var(--muted);letter-spacing:2px;text-transform:uppercase;margin-bottom:24px;}
.ls-btn{width:100%;padding:14px;border-radius:12px;font-size:15px;font-weight:700;border:none;cursor:pointer;margin-bottom:10px;}
.ls-btn.primary{background:var(--accent);color:var(--accent-on);}
.ls-btn.secondary{background:var(--surface2);color:var(--text);border:1px solid var(--border);}
.ls-signout{font-size:12px;color:var(--muted);cursor:pointer;margin-top:16px;text-decoration:underline;}
@media(min-width:768px){.grid-stat{grid-template-columns:repeat(4,1fr);}}
@media(min-width:1024px){
  .bottom-nav{left:0;width:220px;top:0;right:auto;height:100dvh;flex-direction:column;border-top:none;border-right:1px solid var(--border);padding:0 0 20px;align-items:stretch;}
  .nav-item{flex:none;flex-direction:row;justify-content:flex-start;padding:10px 20px;gap:12px;align-items:center;border-left:3px solid transparent;}
  .nav-item.active{background:var(--accent-dim);border-left-color:var(--accent);}
  .nav-label{font-size:13px;letter-spacing:0.2px;text-transform:none;}
  .sidebar-logo{display:flex;flex-direction:column;padding:20px;border-bottom:1px solid var(--border);margin-bottom:6px;}
  .logo-lockup{display:flex;align-items:center;gap:10px;}
  .logo-main{font-family:var(--font-display);font-size:26px;letter-spacing:3px;color:var(--accent);line-height:1;}
  .logo-sub{font-size:8px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;margin-top:3px;}
  .sidebar-user{display:flex;margin:auto 12px 0;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:10px 12px;align-items:center;gap:10px;}
  .su-av{width:30px;height:30px;border-radius:50%;background:var(--accent-dim);color:var(--accent);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0;}
  .su-name{font-size:12px;font-weight:600;}
  .su-role{font-size:9px;color:var(--muted);}
  .main-scroll{margin-left:220px;padding:28px 32px 32px;}
  .chat-wrap{margin-left:220px;height:100dvh;}
  .chat-input-area{padding-bottom:calc(10px + var(--safe-bottom));}
  .modal-overlay{align-items:center;}
  .modal{border-radius:20px;padding:24px;max-width:420px;}
  .page-title{font-size:38px;}
}
`;

const QUICK_EMOJIS = ["🔥","💀","📈","💸","🚀","🤣","😭","👑","🐐","💪","🎯","🤑","📉","🤡","👏","⚡"];
const TENOR_GIFS = [
  {id:1,url:"https://media.tenor.com/x8v1oNUOmg4AAAC/rickroll-roll.gif",label:"Rickroll"},
  {id:2,url:"https://media.tenor.com/2ywGCGdBMgMAAAAC/stonks-stocks.gif",label:"Stonks 📈"},
  {id:3,url:"https://media.tenor.com/K2gDW2K1YrwAAAAC/money-cash.gif",label:"Money 💸"},
  {id:4,url:"https://media.tenor.com/1136oHGHHXkAAAAC/crying-crying-laughing.gif",label:"LOL 😂"},
  {id:5,url:"https://media.tenor.com/jdmExiYCfHsAAAAC/stock-market-recession.gif",label:"Recession 📉"},
  {id:6,url:"https://media.tenor.com/Wt8cZ01BW34AAAAC/laughing-out-loud.gif",label:"LFG 🔥"},
  {id:7,url:"https://media.tenor.com/h7poSKMkFbYAAAAC/dumpster-fire-fire.gif",label:"Dumpster 🔥"},
  {id:8,url:"https://media.tenor.com/UoB7dM0YiDQAAAAC/spongebob-money.gif",label:"SpongeBob 💰"},
];

// ── MiniChart ────────────────────────────────────────────────────────────────
function MiniChart({data}){
  if(!data||data.length===0) return null;
  const max=Math.max(...data.map(d=>d.value));
  const min=Math.min(...data.map(d=>d.value));
  return(
    <div>
      <div className="mini-chart">
        {data.map((d,i)=>(
          <div key={i} className={`bar${i===data.length-1?" last":""}`}
            style={{height:`${((d.value-min)/(max-min+1))*48+8}px`}}/>
        ))}
      </div>
      <div className="chart-labels">
        {data.map((d,i)=><span key={i} className="chart-lbl">W{d.week}</span>)}
      </div>
    </div>
  );
}

// ── MascotBanner ─────────────────────────────────────────────────────────────
function MascotBanner({returnPct}){
  const isPos=returnPct>=0;
  const isBig=Math.abs(returnPct)>=5;
  const quote=isPos&&isBig?"WE ARE SO BACK! 🚀💸"
    :isPos?"Looking good bro! 📈"
    :isBig?"IT'S FINE. IT'S FINE. 😭"
    :"Could be worse bro... 😬";
  return(
    <div style={{
      display:"flex",alignItems:"center",gap:16,
      background:isPos?"var(--accent-dim)":"rgba(220,38,38,0.07)",
      border:`1px solid ${isPos?"var(--accent-border)":"rgba(220,38,38,0.2)"}`,
      borderRadius:16,padding:"14px 18px",marginBottom:14,
    }}>
      <div style={{flexShrink:0}}>
        {isPos&&isBig?<MascotHype size={80}/>:!isPos?<MascotPanic size={80}/>:<MascotDefault size={80}/>}
      </div>
      <div>
        <div style={{fontSize:13,color:isPos?"var(--accent)":"var(--red)",fontWeight:700,marginBottom:4}}>{quote}</div>
        <div style={{fontSize:11,color:"var(--muted)"}}>
          {isPos?`You're up ${fmtPct(returnPct)} overall`:`Down ${fmtPct(returnPct)} but there's still time`}
        </div>
      </div>
    </div>
  );
}

// ── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({user,league,member,holdings,snapshots,onTrade}){
  const portfolioValue=(member?.cash||0)+holdings.reduce((a,h)=>a+(h.current_price||h.avg_cost)*h.shares,0);
  const returnPct=((portfolioValue-league.starting_bankroll)/league.starting_bankroll)*100;

  return(
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">HOME BASE</div>
          <div className="page-sub">Week {league.current_week} of {league.season_length} · {league.name}</div>
        </div>
        <div className="league-chip">💼 {league.name}</div>
      </div>
      <MascotBanner returnPct={returnPct}/>
      <div className="grid-stat section-gap">
        {[
          {lbl:"Portfolio",val:fmt$(portfolioValue),chg:fmtPct(returnPct),pos:returnPct>=0},
          {lbl:"Cash",val:fmt$(member?.cash||0),chg:"available",pos:null},
          {lbl:"Holdings",val:holdings.length,chg:"positions",pos:null},
          {lbl:"Week",val:`${league.current_week} / ${league.season_length}`,chg:"season",pos:null},
        ].map((s,i)=>(
          <div key={i} className="card card-sm">
            <div className="stat-lbl">{s.lbl}</div>
            <div className={`stat-val${s.pos===true?" pos":s.pos===false?" neg":""}`}>{s.val}</div>
            <div className={`stat-chg ${s.pos===true?"pos":s.pos===false?"neg":"text-muted"}`}>{s.chg}</div>
          </div>
        ))}
      </div>
      <div className="card section-gap">
        <div className="card-title">📈 Portfolio Growth</div>
        <div className={`stat-val ${returnPct>=0?"pos":"neg"}`}>{fmt$(portfolioValue)}</div>
        <div className={`stat-chg ${returnPct>=0?"pos":"neg"}`}>{fmtPct(returnPct)} all-time return</div>
        <MiniChart data={snapshots.map(s=>({week:s.week,value:s.portfolio_value}))}/>
      </div>
      <div className="card">
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
          <div className="card-title" style={{margin:0}}>💼 My Holdings</div>
          <button className="trade-btn" onClick={()=>onTrade(null)}>+ Trade</button>
        </div>
        {holdings.length===0?(
          <div style={{textAlign:"center",padding:"24px 0",color:"var(--muted)",fontSize:13}}>
            No holdings yet — hit Trade to buy your first stock!
          </div>
        ):holdings.map(h=>{
          const price=h.current_price||h.avg_cost;
          const gl=(price-h.avg_cost)*h.shares;
          const glPct=((price-h.avg_cost)/h.avg_cost)*100;
          return(
            <div key={h.id} className="holding-row">
              <div className="holding-left">
                <span className="ticker-pill">{h.ticker}</span>
                <span className="holding-name">{h.name}</span>
              </div>
              <div className="holding-right">
                <div className={`holding-val ${gl>=0?"pos":"neg"}`}>{gl>=0?"+":""}{fmt$(gl)}</div>
                <div className={`holding-chg ${glPct>=0?"pos":"neg"}`}>{fmtPct(glPct)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Market ───────────────────────────────────────────────────────────────────
function Market({stocks,loading,lastUpdated,error,onRefresh,onTrade}){
  const [search,setSearch]=useState("");
  const query=search.trim().toLowerCase();
  const filtered=stocks.filter(s=>
    s.ticker.toLowerCase().includes(query)||
    s.name.toLowerCase().includes(query)
  );
  const displayLimit=query?200:500;
  const displayed=filtered.slice(0,displayLimit);
  const hiddenCount=Math.max(0,filtered.length-displayed.length);
  return(
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">MARKET</div>
          <div className="page-sub">
            {loading
              ? `Loading ${stocks.length > 0 ? stocks.length.toLocaleString() + " tickers" : "market"}...`
              : lastUpdated
                ? `${stocks.length.toLocaleString()} tickers · Updated ${lastUpdated.toLocaleTimeString()} · refreshes every 60s`
                : "All available stocks"}
          </div>
        </div>
        {!loading&&onRefresh&&(
          <button className="trade-btn" onClick={onRefresh}>↻ Refresh</button>
        )}
      </div>
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input className="search-bar" placeholder="Search all tickers..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      {error&&!loading&&stocks.length===0&&(
        <div className="card" style={{marginBottom:14,color:"var(--red)",fontSize:13,padding:14}}>{error}</div>
      )}
      <div className="card">
        {loading&&stocks.length===0?(
          <div style={{textAlign:"center",padding:"32px 0",color:"var(--muted)"}}>Loading real prices... 📡</div>
        ):filtered.length===0?(
          <div style={{textAlign:"center",padding:"32px 0",color:"var(--muted)"}}>
            {search?`No matches for "${search}" in ${stocks.length.toLocaleString()} tickers`:"No prices available right now."}
          </div>
        ):(
          <>
          {stocks.length>0&&(
            <div style={{fontSize:11,color:"var(--muted)",padding:"0 0 12px"}}>
              {query
                ? `${filtered.length.toLocaleString()} match${filtered.length===1?"":"es"} in ${stocks.length.toLocaleString()} tickers`
                : `${stocks.length.toLocaleString()} tickers available · top ${displayed.length.toLocaleString()} by volume`}
            </div>
          )}
          {displayed.map(s=>(
          <div key={s.ticker} className="market-row">
            <div className="market-left">
              <span className="ticker-pill">{s.ticker}</span>
              <div className="market-name">{s.name} · {s.sector}</div>
            </div>
            <div className="market-right">
              <div>
                <div className="market-price">{fmt$(s.price)}</div>
                <div className={`market-chg ${s.change>=0?"pos":"neg"}`}>{fmtPct(s.change)}</div>
              </div>
              <button className="trade-btn" onClick={()=>onTrade(s)}>Trade</button>
            </div>
          </div>
        ))}
          {hiddenCount>0&&(
            <div style={{textAlign:"center",padding:"16px 0 8px",color:"var(--muted)",fontSize:12}}>
              {query?`Refine your search to see more than ${displayLimit} results`:`Search by ticker to find any of the ${stocks.length.toLocaleString()} available symbols`}
            </div>
          )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Standings ────────────────────────────────────────────────────────────────
function Standings({standings,league}){
  const colors=["#059669","#d97706","#2563eb","#7c3aed","#ea580c","#dc2626"];
  return(
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">STANDINGS</div>
          <div className="page-sub">Top {league.playoff_size} make playoffs</div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">🏅 League Table</div>
        {standings.length===0?(
          <div style={{textAlign:"center",padding:"24px 0",color:"var(--muted)",fontSize:13}}>
            Standings load after first week snapshots
          </div>
        ):standings.map((p,i)=>(
          <div key={p.id} className="standing-row">
            <div className="rank-num">{i===0?"🏆":i+1}</div>
            <div className="s-avatar" style={{background:colors[i%colors.length]+"22",color:colors[i%colors.length]}}>{p.avatar}</div>
            <div className="s-info">
              <div className="s-name">{p.name}</div>
              <div className="s-record">{p.record}</div>
            </div>
            <div className="s-right">
              <div className="s-val">{p.wins}W · {p.losses}L</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Chat ─────────────────────────────────────────────────────────────────────
function Chat({user,league,profile,onBack}){
  const [messages,setMessages]=useState([]);
  const [text,setText]=useState("");
  const [showEmoji,setShowEmoji]=useState(false);
  const [showGif,setShowGif]=useState(false);
  const [error,setError]=useState("");
  const [sending,setSending]=useState(false);
  const bottomRef=useRef(null);
  const inputRef=useRef(null);

  const enrichMessage=row=>{
    if(!row) return null;
    const joined=row.profiles;
    if(joined) return {...row,profiles:joined};
    if(row.user_id===user.id&&profile){
      return {...row,profiles:{username:profile.username,avatar_initials:profile.avatar_initials}};
    }
    return row;
  };

  const appendMessage=row=>{
    const next=enrichMessage(row);
    if(!next?.id) return;
    setMessages(m=>m.some(x=>x.id===next.id)?m:[...m,next]);
  };

  useEffect(()=>{
    const load=async()=>{
      const {data,error:loadError}=await supabase
        .from("messages")
        .select("*, profiles(username,avatar_initials)")
        .eq("league_id",league.id)
        .order("sent_at",{ascending:true})
        .limit(100);
      if(loadError){
        setError(loadError.message);
        return;
      }
      if(data) setMessages(data);
    };
    load();

    const sub=supabase.channel("messages:"+league.id)
      .on("postgres_changes",{event:"INSERT",schema:"public",table:"messages",filter:`league_id=eq.${league.id}`},
        payload=>{
          const row=payload.new;
          if(!row?.id) return;
          setMessages(m=>{
            if(m.some(x=>x.id===row.id)) return m;
            const enriched=row.profiles
              ?row
              :row.user_id===user.id&&profile
                ?{...row,profiles:{username:profile.username,avatar_initials:profile.avatar_initials}}
                :row;
            return [...m,enriched];
          });
        }
      ).subscribe();
    return()=>supabase.removeChannel(sub);
  },[league.id,user.id,profile]);

  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);

  const send=async(override)=>{
    const msg=override||text.trim();
    if(!msg||sending) return;
    setSending(true);
    setError("");
    const {data,error:sendError}=await supabase
      .from("messages")
      .insert({league_id:league.id,user_id:user.id,content:msg,type:"text"})
      .select("*")
      .single();
    setSending(false);
    if(sendError){
      setError(sendError.message);
      return;
    }
    appendMessage(data);
    setText("");
    setShowEmoji(false);
    setShowGif(false);
  };

  const sendGif=async(gif)=>{
    if(sending) return;
    setSending(true);
    setError("");
    const {data,error:sendError}=await supabase
      .from("messages")
      .insert({league_id:league.id,user_id:user.id,gif_url:gif.url,type:"gif"})
      .select("*")
      .single();
    setSending(false);
    if(sendError){
      setError(sendError.message);
      return;
    }
    appendMessage(data);
    setShowGif(false);
  };

  const addEmoji=e=>{setText(t=>t+e);setShowEmoji(false);inputRef.current?.focus();};
  const handleKey=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}};

  return(
    <div className="chat-wrap">
      <div className="chat-header">
        <button type="button" className="chat-back-btn" onClick={onBack}>← Back</button>
        <div className="chat-header-text">
          <div className="page-title" style={{fontSize:26}}>SMACK TALK 💬</div>
          <div className="page-sub">{league.name}</div>
        </div>
      </div>
      <div className="chat-messages">
        {messages.length===0&&(
          <div className="chat-empty">No messages yet. Be the first to talk trash.</div>
        )}
        {messages.map(msg=>{
          const isMe=msg.user_id===user.id;
          const name=msg.profiles?.username||"Unknown";
          const avatar=msg.profiles?.avatar_initials||"??";
          return(
            <div key={msg.id} className={`msg-row${isMe?" me":""}`}>
              {!isMe&&<div className="msg-av" style={{background:"var(--surface2)",color:"var(--text)"}}>{avatar}</div>}
              <div>
                {!isMe&&<div className="msg-name" style={{color:"var(--accent)",marginLeft:4}}>{name}</div>}
                {msg.type==="text"?(
                  <div className="msg-bubble">{msg.content}<div className="msg-time">{new Date(msg.sent_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div></div>
                ):(
                  <div className="msg-bubble gif-bubble">
                    <img src={msg.gif_url} alt="gif" className="msg-gif" loading="lazy"/>
                    <div className="msg-time" style={{paddingLeft:2,marginTop:4}}>{new Date(msg.sent_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div>
                  </div>
                )}
              </div>
              {isMe&&<div className="msg-av" style={{background:"var(--accent-dim)",color:"var(--accent)"}}>{profile?.avatar_initials||"ME"}</div>}
            </div>
          );
        })}
        <div ref={bottomRef}/>
      </div>
      <div className="chat-input-area">
        {error&&<div className="chat-error">{error}</div>}
        {showEmoji&&(
          <div className="picker-panel">
            <div className="picker-title">Quick Emojis</div>
            <div className="emoji-grid">{QUICK_EMOJIS.map(e=><button key={e} className="emoji-btn" onClick={()=>addEmoji(e)}>{e}</button>)}</div>
          </div>
        )}
        {showGif&&(
          <div className="picker-panel">
            <div className="picker-title">Send a GIF</div>
            <div className="gif-grid">{TENOR_GIFS.map(g=>(
              <div key={g.id} className="gif-item" onClick={()=>sendGif(g)}>
                <img src={g.url} alt={g.label} loading="lazy"/>
                <div className="gif-label">{g.label}</div>
              </div>
            ))}</div>
          </div>
        )}
        <div className="chat-toolbar">
          <button className={`toolbar-btn${showEmoji?" panel-open":""}`} onClick={()=>{setShowEmoji(v=>!v);setShowGif(false);}}>😄 Emoji</button>
          <button className={`toolbar-btn${showGif?" panel-open":""}`} onClick={()=>{setShowGif(v=>!v);setShowEmoji(false);}}>🎬 GIF</button>
          {["🔥 LFG!","💀 RIP","📈 Mooning","🤡 L take","👑 No cap","🚀 Send it"].map(s=>(
            <button key={s} className="toolbar-btn" onClick={()=>send(s)}>{s}</button>
          ))}
        </div>
        <div className="chat-input-row">
          <textarea ref={inputRef} className="chat-input" placeholder="Talk your trash..." value={text}
            onChange={e=>setText(e.target.value)} onKeyDown={handleKey} rows={1}/>
          <button className="send-btn" onClick={()=>send()} disabled={!text.trim()||sending}>➤</button>
        </div>
      </div>
    </div>
  );
}

// ── Trade Modal ───────────────────────────────────────────────────────────────
function TradeModal({stock,user,league,member,onClose,onConfirm}){
  const [shares,setShares]=useState(1);
  const [action,setAction]=useState("buy");
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const s=stock||{ticker:"AAPL",name:"Apple Inc",price:196.40,change:0.84};
  const total=shares*s.price;

  const execute=async()=>{
    setLoading(true);setError("");
    try{
      if(action==="buy"){
        if(total>(member?.cash||0)) throw new Error("Not enough cash!");
        // deduct cash
        await supabase.from("league_members").update({cash:(member.cash||0)-total}).eq("league_id",league.id).eq("user_id",user.id);
        // check existing holding
        const {data:existing}=await supabase.from("holdings").select("*").eq("league_id",league.id).eq("user_id",user.id).eq("ticker",s.ticker).single();
        if(existing){
          const newShares=existing.shares+shares;
          const newAvg=((existing.avg_cost*existing.shares)+(s.price*shares))/newShares;
          await supabase.from("holdings").update({shares:newShares,avg_cost:newAvg}).eq("id",existing.id);
        } else {
          await supabase.from("holdings").insert({league_id:league.id,user_id:user.id,ticker:s.ticker,name:s.name,shares,avg_cost:s.price});
        }
      } else {
        const {data:existing}=await supabase.from("holdings").select("*").eq("league_id",league.id).eq("user_id",user.id).eq("ticker",s.ticker).single();
        if(!existing||existing.shares<shares) throw new Error("Not enough shares!");
        if(existing.shares===shares){
          await supabase.from("holdings").delete().eq("id",existing.id);
        } else {
          await supabase.from("holdings").update({shares:existing.shares-shares}).eq("id",existing.id);
        }
        await supabase.from("league_members").update({cash:(member.cash||0)+total}).eq("league_id",league.id).eq("user_id",user.id);
      }
      // log trade
      await supabase.from("trades").insert({league_id:league.id,user_id:user.id,ticker:s.ticker,action,shares,price:s.price,total});
      onConfirm(action,shares,s);
    }catch(e){setError(e.message);}
    setLoading(false);
  };

  return(
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-handle"/>
        <div className="modal-title">{action==="buy"?"BUY":"SELL"} {s.ticker}</div>
        <div className="tabs">
          <button className={`tab${action==="buy"?" active-buy":""}`} onClick={()=>setAction("buy")}>Buy</button>
          <button className={`tab${action==="sell"?" active-sell":""}`} onClick={()=>setAction("sell")}>Sell</button>
        </div>
        {error&&<div style={{background:"rgba(220,38,38,0.1)",border:"1px solid rgba(220,38,38,0.3)",color:"var(--red)",borderRadius:8,padding:"8px 12px",fontSize:12,marginBottom:12}}>{error}</div>}
        <label className="form-lbl">Stock</label>
        <div style={{background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:10,padding:"11px 14px",marginBottom:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontWeight:600}}>{s.ticker} · {s.name}</span>
          <span className="mono">{fmt$(s.price)}</span>
        </div>
        <label className="form-lbl">Shares</label>
        <input className="form-input" type="number" min="1" value={shares} onChange={e=>setShares(Math.max(1,Number(e.target.value)))}/>
        <div className="trade-preview">
          <div className="preview-row"><span className="text-muted">Price / share</span><span className="mono">{fmt$(s.price)}</span></div>
          <div className="preview-row"><span className="text-muted">Shares</span><span className="mono">{shares}</span></div>
          <div className="preview-row"><span className="text-muted">Cash available</span><span className="mono">{fmt$(member?.cash||0)}</span></div>
          <div className="preview-row"><span>{action==="buy"?"Total Cost":"Proceeds"}</span><span className="mono">{fmt$(total)}</span></div>
        </div>
        <button className={`btn-full ${action==="buy"?"btn-buy":"btn-sell"}`} onClick={execute} disabled={loading}>
          {loading?"Processing...":` Confirm ${action==="buy"?"Buy":"Sell"} · ${fmt$(total)}`}
        </button>
        <button className="btn-full btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

// ── League Select Screen ──────────────────────────────────────────────────────
function LeagueSelect({user,onLeagueJoined,onSignOut}){
  const [view,setView]=useState("home");
  if(view==="create") return <LeagueCreate user={user} onLeagueJoined={onLeagueJoined}/>;
  if(view==="join")   return <LeagueJoin   user={user} onLeagueJoined={onLeagueJoined}/>;
  return(
    <>
      <style>{css}</style>
      <div className="league-select-wrap">
        <div className="league-select-card">
          <div style={{display:"flex",justifyContent:"center",marginBottom:12}}>
            <MascotDefault size={90}/>
          </div>
          <div className="ls-logo">StockBros</div>
          <div className="ls-sub">Fantasy Investing</div>
          <button className="ls-btn primary" onClick={()=>setView("create")}>➕ Create a League</button>
          <button className="ls-btn secondary" onClick={()=>setView("join")}>🎟️ Join with Invite Code</button>
          <div className="ls-signout" onClick={onSignOut}>Sign out</div>
        </div>
      </div>
    </>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App(){
  const [user,setUser]=useState(null);
  const [profile,setProfile]=useState(null);
  const [league,setLeague]=useState(null);
  const [member,setMember]=useState(null);
  const [holdings,setHoldings]=useState([]);
  const [snapshots,setSnapshots]=useState([]);
  const [standings,setStandings]=useState([]);
  const [page,setPage]=useState("dashboard");
  const [tradeStock,setTradeStock]=useState(null);
  const [showTrade,setShowTrade]=useState(false);
  const [toast,setToast]=useState(null);
  const [chatBadge,setChatBadge]=useState(0);
  const [loading,setLoading]=useState(true);
  const { stocks, loading:stocksLoading, lastUpdated, error:stocksError, refresh:refreshStocks } = useStocks();

  // check existing session
  useEffect(()=>{
    supabase.auth.getSession().then(({data:{session}})=>{
      if(session?.user) loadUser(session.user);
      else setLoading(false);
    });
    supabase.auth.onAuthStateChange((_,session)=>{
      if(session?.user) loadUser(session.user);
      else { setUser(null); setLoading(false); }
    });
  },[]);

  const loadUser=async(u)=>{
    setUser(u);
    const {data:prof}=await supabase.from("profiles").select("*").eq("id",u.id).single();
    setProfile(prof);
    // check if in any league
    const {data:mem}=await supabase.from("league_members").select("*, leagues(*)").eq("user_id",u.id).limit(1).single();
    if(mem?.leagues){
      setLeague(mem.leagues);
      setMember(mem);
      loadLeagueData(mem.leagues.id,u.id);
    }
    setLoading(false);
  };

  const loadLeagueData=async(leagueId,userId)=>{
    const [{data:h},{data:s},{data:st}]=await Promise.all([
      supabase.from("holdings").select("*").eq("league_id",leagueId).eq("user_id",userId),
      getSnapshots(leagueId,userId),
      getLeagueStandings(leagueId),
    ]);
    setHoldings(h||[]);
    setSnapshots(Array.isArray(s)?s:s||[]);
    setStandings(st||[]);
  };

  // merge live prices into holdings
  const holdingsWithPrices=holdings.map(h=>{
    const live=stocks.find(s=>s.ticker===h.ticker);
    return{...h,current_price:live?.price||h.avg_cost,change_pct:live?.change||0};
  });

  const openTrade=s=>{setTradeStock(s);setShowTrade(true);};
  const closeTrade=()=>setShowTrade(false);
  const confirmTrade=async(action,shares,s)=>{
    setShowTrade(false);
    setToast(`${action==="buy"?"✅ Bought":"🔴 Sold"} ${shares}x ${s.ticker}`);
    setTimeout(()=>setToast(null),3000);
    // reload data
    if(league&&user){
      const {data:mem}=await supabase.from("league_members").select("*").eq("league_id",league.id).eq("user_id",user.id).single();
      setMember(mem);
      const {data:h}=await supabase.from("holdings").select("*").eq("league_id",league.id).eq("user_id",user.id);
      setHoldings(h||[]);
    }
  };

  const handleLeagueJoined=async(lg)=>{
    setLeague(lg);
    const {data:mem}=await supabase.from("league_members").select("*").eq("league_id",lg.id).eq("user_id",user.id).single();
    setMember(mem);
    loadLeagueData(lg.id,user.id);
  };

  const handleSignOut=async()=>{
    await supabase.auth.signOut();
    setUser(null);setLeague(null);setMember(null);setHoldings([]);
  };

  const goTo=key=>{setPage(key);if(key==="chat")setChatBadge(0);};

  const navItems=[
    {key:"dashboard",icon:"📊",label:"Home"},
    {key:"market",   icon:"📈",label:"Market"},
    {key:"standings",icon:"🏅",label:"Standings"},
    {key:"chat",     icon:"💬",label:"Chat",badge:chatBadge},
    {key:"settings", icon:"⚙️",label:"Settings"},
  ];

  if(loading) return(
    <>
      <style>{css}</style>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100dvh",background:"var(--bg)",flexDirection:"column",gap:16}}>
        <MascotDefault size={80}/>
        <div style={{color:"var(--muted)",fontSize:13}}>Loading StockBros...</div>
      </div>
    </>
  );

  if(!user) return <><style>{css}</style><Auth onAuth={u=>loadUser(u)}/></>;
  if(!league) return <><style>{css}</style><LeagueSelect user={user} onLeagueJoined={handleLeagueJoined} onSignOut={handleSignOut}/></>;

  return(
    <>
      <style>{css}</style>
      <div className="app">
        <nav className="bottom-nav">
          <div className="sidebar-logo">
            <div className="logo-lockup">
              <MascotDefault size={44}/>
              <div>
                <div className="logo-main">StockBros</div>
                <div className="logo-sub">Fantasy Investing</div>
              </div>
            </div>
          </div>
          {navItems.map(n=>(
            <div key={n.key} className={`nav-item${page===n.key?" active":""}`} onClick={()=>goTo(n.key)}>
              <span className="nav-icon">{n.icon}</span>
              <span className="nav-label">{n.label}</span>
              {n.badge>0&&<span className="nav-badge">{n.badge}</span>}
            </div>
          ))}
          <div className="sidebar-user">
            <div className="su-av">{profile?.avatar_initials||"??"}</div>
            <div>
              <div className="su-name">{profile?.username||user.email}</div>
              <div className="su-role">{league.commissioner_id===user.id?"Commissioner":"Member"}</div>
            </div>
          </div>
        </nav>

        {page==="chat"?(
          <Chat user={user} league={league} profile={profile} onBack={()=>goTo("dashboard")}/>
        ):(
          <div className="main-scroll">
            {page==="dashboard"&&<Dashboard user={user} league={league} member={member} holdings={holdingsWithPrices} snapshots={snapshots} onTrade={openTrade}/>}
            {page==="market"   &&<Market stocks={stocks} loading={stocksLoading} lastUpdated={lastUpdated} error={stocksError} onRefresh={refreshStocks} onTrade={openTrade}/>}
            {page==="standings"&&<Standings standings={standings} league={league}/>}
            {page==="settings" &&(
  <div>
    <div className="page-header">
      <div><div className="page-title">SETTINGS</div><div className="page-sub">{league.name}</div></div>
    </div>
    <div className="card">
      <div className="card-title">Account</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0"}}>
        <div>
          <div style={{fontSize:13,fontWeight:600}}>{profile?.username}</div>
          <div style={{fontSize:11,color:"#888"}}>{user.email}</div>
        </div>
        <button onClick={handleSignOut} style={{padding:"8px 16px",borderRadius:8,background:"rgba(255,59,92,0.1)",border:"1px solid rgba(255,59,92,0.3)",color:"#ff3b5c",fontSize:12,fontWeight:600,cursor:"pointer"}}>Sign Out</button>
      </div>
    </div>

    <div className="card" style={{marginTop:14}}>
      <div className="card-title">Invite Friends</div>
      <div style={{textAlign:"center",padding:"8px 0 16px"}}>
        <div style={{fontSize:12,color:"#888",marginBottom:12}}>Share this code or link with friends to join your league</div>
        
        <div style={{background:"#f0fdf8",border:"2px dashed #00e5a0",borderRadius:12,padding:"16px",marginBottom:16}}>
          <div style={{fontSize:11,color:"#888",marginBottom:4,letterSpacing:1}}>INVITE CODE</div>
          <div style={{fontFamily:"JetBrains Mono,monospace",fontSize:32,fontWeight:700,color:"#00c27a",letterSpacing:6}}>{league.invite_code}</div>
        </div>

        <div style={{display:"flex",gap:10,flexDirection:"column"}}>
          <button onClick={()=>{
            navigator.clipboard.writeText(league.invite_code);
            setToast("✅ Invite code copied!");
            setTimeout(()=>setToast(null),3000);
          }} style={{width:"100%",padding:"12px",borderRadius:10,background:"#00e5a0",color:"#000",fontSize:14,fontWeight:700,border:"none",cursor:"pointer"}}>
            📋 Copy Invite Code
          </button>

          <button onClick={()=>{
            const link = `https://stockbros-five.vercel.app?join=${league.invite_code}`;
            navigator.clipboard.writeText(link);
            setToast("✅ Invite link copied!");
            setTimeout(()=>setToast(null),3000);
          }} style={{width:"100%",padding:"12px",borderRadius:10,background:"#f0fdf8",color:"#00a36c",fontSize:14,fontWeight:600,border:"1px solid #00e5a0",cursor:"pointer"}}>
            🔗 Copy Invite Link
          </button>

          <button onClick={()=>{
            const link = `https://stockbros-five.vercel.app?join=${league.invite_code}`;
            const text = `Join my StockBros fantasy investing league! 📈💸\n\nUse code: ${league.invite_code}\nOr click: ${link}`;
            if(navigator.share){
              navigator.share({title:"Join my StockBros league!",text,url:link});
            } else {
              navigator.clipboard.writeText(text);
              setToast("✅ Copied to clipboard!");
              setTimeout(()=>setToast(null),3000);
            }
          }} style={{width:"100%",padding:"12px",borderRadius:10,background:"#111",color:"white",fontSize:14,fontWeight:600,border:"none",cursor:"pointer"}}>
            📱 Share via Phone
          </button>
        </div>
      </div>
    </div>

    <div className="card" style={{marginTop:14}}>
      <div className="card-title">League Info</div>
      <div style={{fontSize:13,marginBottom:8}}><span style={{color:"#888"}}>League: </span>{league.name}</div>
      <div style={{fontSize:13,marginBottom:8}}><span style={{color:"#888"}}>Season: </span>Week {league.current_week} of {league.season_length}</div>
      <div style={{fontSize:13}}><span style={{color:"#888"}}>Starting Bankroll: </span>{fmt$(league.starting_bankroll)}</div>
    </div>
  </div>
)
}
          </div>
        )}

        {showTrade&&<TradeModal stock={tradeStock} user={user} league={league} member={member} onClose={closeTrade} onConfirm={confirmTrade}/>}
        {toast&&<div className="toast">{toast}</div>}
      </div>
    </>
  );
}