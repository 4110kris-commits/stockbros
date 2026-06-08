import { useState, useRef, useEffect } from "react";

// ── Mock Data ──────────────────────────────────────────────────────────────
const MOCK_PLAYERS = [
  { id: 1, name: "Kristofer", avatar: "KR", record: "3-0", portfolio_value: 114820, return_pct: 14.82, rank: 1, color: "#00e5a0" },
  { id: 2, name: "Jake T.",   avatar: "JT", record: "2-1", portfolio_value: 108340, return_pct: 8.34,  rank: 2, color: "#f5a623" },
  { id: 3, name: "Maria S.", avatar: "MS", record: "2-1", portfolio_value: 106910, return_pct: 6.91,  rank: 3, color: "#4fc3f7" },
  { id: 4, name: "Devon L.", avatar: "DL", record: "1-2", portfolio_value: 99120,  return_pct: -0.88, rank: 4, color: "#ce93d8" },
  { id: 5, name: "Priya N.", avatar: "PN", record: "1-2", portfolio_value: 97450,  return_pct: -2.55, rank: 5, color: "#ff8a65" },
  { id: 6, name: "Colt R.",  avatar: "CR", record: "0-3", portfolio_value: 91200,  return_pct: -8.80, rank: 6, color: "#ef5350" },
];
const MOCK_HOLDINGS = [
  { ticker: "NVDA", name: "NVIDIA Corp",  shares: 12,   avg_cost: 892.40,  current: 1024.60, sector: "Technology", change_pct: 2.31  },
  { ticker: "TSLA", name: "Tesla Inc",    shares: 20,   avg_cost: 248.10,  current: 271.80,  sector: "Consumer",   change_pct: -1.22 },
  { ticker: "AAPL", name: "Apple Inc",    shares: 35,   avg_cost: 178.50,  current: 196.40,  sector: "Technology", change_pct: 0.84  },
  { ticker: "BTC",  name: "Bitcoin",      shares: 0.45, avg_cost: 62400,   current: 71200,   sector: "Crypto",     change_pct: 3.17  },
  { ticker: "SPY",  name: "S&P 500 ETF",  shares: 18,   avg_cost: 510.20,  current: 528.90,  sector: "ETF",        change_pct: 0.43  },
];
const MOCK_STOCKS = [
  { ticker: "AAPL",  name: "Apple Inc",      price: 196.40,  change: 0.84,  sector: "Technology", mktcap: "3.01T" },
  { ticker: "MSFT",  name: "Microsoft",      price: 428.70,  change: 1.12,  sector: "Technology", mktcap: "3.18T" },
  { ticker: "GOOGL", name: "Alphabet",       price: 178.20,  change: -0.33, sector: "Technology", mktcap: "2.21T" },
  { ticker: "AMZN",  name: "Amazon",         price: 194.50,  change: 2.05,  sector: "Consumer",   mktcap: "2.03T" },
  { ticker: "META",  name: "Meta Platforms", price: 521.30,  change: 1.78,  sector: "Technology", mktcap: "1.32T" },
  { ticker: "NVDA",  name: "NVIDIA Corp",    price: 1024.60, change: 2.31,  sector: "Technology", mktcap: "2.51T" },
  { ticker: "TSLA",  name: "Tesla Inc",      price: 271.80,  change: -1.22, sector: "Consumer",   mktcap: "0.87T" },
  { ticker: "BTC",   name: "Bitcoin",        price: 71200,   change: 3.17,  sector: "Crypto",     mktcap: "1.40T" },
  { ticker: "ETH",   name: "Ethereum",       price: 3840,    change: 1.95,  sector: "Crypto",     mktcap: "0.46T" },
  { ticker: "SPY",   name: "S&P 500 ETF",    price: 528.90,  change: 0.43,  sector: "ETF",        mktcap: "N/A"   },
  { ticker: "QQQ",   name: "Nasdaq ETF",     price: 446.20,  change: 0.91,  sector: "ETF",        mktcap: "N/A"   },
  { ticker: "AMD",   name: "AMD",            price: 162.40,  change: -0.55, sector: "Technology", mktcap: "0.26T" },
];
const WEEKLY_DATA = [
  { week: 1, value: 100000 }, { week: 2, value: 103400 },
  { week: 3, value: 110200 }, { week: 4, value: 114820 },
];
const QUICK_EMOJIS = ["🔥","💀","📈","💸","🚀","🤣","😭","👑","🐐","💪","🎯","🤑","📉","🤡","👏","⚡"];
const TENOR_GIFS = [
  { id: 1, url: "https://media.tenor.com/x8v1oNUOmg4AAAC/rickroll-roll.gif",           label: "Rickroll"     },
  { id: 2, url: "https://media.tenor.com/2ywGCGdBMgMAAAAC/stonks-stocks.gif",          label: "Stonks 📈"    },
  { id: 3, url: "https://media.tenor.com/K2gDW2K1YrwAAAAC/money-cash.gif",             label: "Money 💸"     },
  { id: 4, url: "https://media.tenor.com/1136oHGHHXkAAAAC/crying-crying-laughing.gif", label: "LOL 😂"       },
  { id: 5, url: "https://media.tenor.com/jdmExiYCfHsAAAAC/stock-market-recession.gif", label: "Recession 📉" },
  { id: 6, url: "https://media.tenor.com/Wt8cZ01BW34AAAAC/laughing-out-loud.gif",      label: "LFG 🔥"       },
  { id: 7, url: "https://media.tenor.com/h7poSKMkFbYAAAAC/dumpster-fire-fire.gif",     label: "Dumpster 🔥"  },
  { id: 8, url: "https://media.tenor.com/UoB7dM0YiDQAAAAC/spongebob-money.gif",        label: "SpongeBob 💰" },
];
const INIT_MESSAGES = [
  { id:1, userId:2, user:"Jake T.",  avatar:"JT", color:"#f5a623", text:"Let's gooo week 4! 🔥",                          time:"Mon 9:01am",  type:"text" },
  { id:2, userId:3, user:"Maria S.",avatar:"MS", color:"#4fc3f7", text:"NVDA carrying my whole portfolio rn 🚀📈",        time:"Mon 9:14am",  type:"text" },
  { id:3, userId:6, user:"Colt R.", avatar:"CR", color:"#ef5350", text:"I am NOT okay 😭📉",                              time:"Mon 10:02am", type:"text" },
  { id:4, userId:6, user:"Colt R.", avatar:"CR", color:"#ef5350", gifUrl:"https://media.tenor.com/jdmExiYCfHsAAAAC/stock-market-recession.gif", time:"Mon 10:03am", type:"gif" },
  { id:5, userId:1, user:"Kristofer",avatar:"KR",color:"#00e5a0", text:"3-0 baby 👑 y'all better watch out",             time:"Mon 11:30am", type:"text" },
  { id:6, userId:4, user:"Devon L.",avatar:"DL", color:"#ce93d8", text:"Kristofer really said 'I'm built different' 💀", time:"Mon 11:45am", type:"text" },
  { id:7, userId:2, user:"Jake T.",  avatar:"JT", color:"#f5a623", gifUrl:"https://media.tenor.com/2ywGCGdBMgMAAAAC/stonks-stocks.gif", time:"Mon 12:00pm", type:"gif" },
  { id:8, userId:5, user:"Priya N.",avatar:"PN", color:"#ff8a65", text:"BTC mooning rn let's GOOOO 🤑🚀",               time:"Mon 2:18pm",  type:"text" },
];

const fmt$   = n => "$" + n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtPct = n => (n>=0?"+":"")+n.toFixed(2)+"%";

// ── MASCOT SVGs ────────────────────────────────────────────────────────────
// Hype Bro — big smile, money raining, arms up
const MascotHype = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    {/* floating cash bills */}
    <g opacity="0.9">
      <rect x="8" y="8" width="22" height="13" rx="3" fill="#00e5a0" opacity="0.85"/>
      <text x="19" y="18.5" textAnchor="middle" fontSize="7" fill="#004d35" fontWeight="bold" fontFamily="Arial">$$$</text>
      <rect x="88" y="4" width="22" height="13" rx="3" fill="#00e5a0" opacity="0.85"/>
      <text x="99" y="14.5" textAnchor="middle" fontSize="7" fill="#004d35" fontWeight="bold" fontFamily="Arial">$$$</text>
      <rect x="48" y="2" width="18" height="11" rx="2" fill="#f5a623" opacity="0.8"/>
      <text x="57" y="11" textAnchor="middle" fontSize="6" fill="#5a3800" fontWeight="bold" fontFamily="Arial">$$</text>
    </g>
    {/* shadow */}
    <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
    {/* body */}
    <rect x="34" y="78" width="52" height="52" rx="10" fill="#2563eb"/>
    {/* collar */}
    <polygon points="60,84 52,78 68,78" fill="#1d4ed8"/>
    {/* tie */}
    <polygon points="60,84 56,100 60,104 64,100" fill="#f5a623"/>
    <polygon points="57,82 63,82 61,88 59,88" fill="#f5a623"/>
    {/* left arm raised */}
    <rect x="14" y="58" width="22" height="11" rx="5" fill="#fbbf7a" transform="rotate(-50,25,63)"/>
    {/* right arm raised */}
    <rect x="84" y="58" width="22" height="11" rx="5" fill="#fbbf7a" transform="rotate(50,95,63)"/>
    {/* left hand */}
    <circle cx="18" cy="50" r="8" fill="#fbbf7a"/>
    {/* right hand */}
    <circle cx="102" cy="50" r="8" fill="#fbbf7a"/>
    {/* neck */}
    <rect x="52" y="62" width="16" height="18" rx="4" fill="#fbbf7a"/>
    {/* head */}
    <ellipse cx="60" cy="50" rx="26" ry="26" fill="#fbbf7a"/>
    {/* hair */}
    <ellipse cx="60" cy="26" rx="24" ry="10" fill="#92400e"/>
    <rect x="36" y="24" width="48" height="12" rx="6" fill="#92400e"/>
    {/* hair spikes */}
    <ellipse cx="45" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(-15,45,20)"/>
    <ellipse cx="60" cy="17" rx="6" ry="9" fill="#92400e"/>
    <ellipse cx="75" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(15,75,20)"/>
    {/* sunglasses */}
    <rect x="37" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
    <rect x="64" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
    <line x1="55" y1="49" x2="64" y2="49" stroke="#1e293b" strokeWidth="2"/>
    <line x1="37" y1="49" x2="32" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
    <line x1="82" y1="49" x2="87" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
    {/* big grin */}
    <path d="M47 62 Q60 75 73 62" stroke="#c2410c" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M49 62 Q60 73 71 62" fill="#ef4444" opacity="0.6"/>
    {/* teeth */}
    <rect x="52" y="61" width="7" height="5" rx="1" fill="white" opacity="0.9"/>
    <rect x="60" y="61" width="7" height="5" rx="1" fill="white" opacity="0.9"/>
    {/* rosy cheeks */}
    <ellipse cx="40" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.35"/>
    <ellipse cx="80" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.35"/>
    {/* legs */}
    <rect x="39" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
    <rect x="65" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
    {/* shoes */}
    <ellipse cx="47" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <ellipse cx="73" cy="138" rx="10" ry="4" fill="#1e293b"/>
    {/* chart arrow on shirt */}
    <polyline points="41,112 48,103 55,108 68,95" stroke="#00e5a0" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <polygon points="68,90 73,97 63,97" fill="#00e5a0"/>
  </svg>
);

// Panic Bro — sweating, hands on head, mouth open
const MascotPanic = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    {/* falling arrows */}
    <g opacity="0.85">
      <polyline points="20,8 20,24 30,24" stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <polygon points="15,24 25,30 25,18" fill="#ef4444"/>
      <polyline points="90,5 90,21 100,21" stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <polygon points="85,21 95,27 95,15" fill="#ef4444"/>
    </g>
    {/* sweat drops */}
    <ellipse cx="26" cy="42" rx="3" ry="5" fill="#60a5fa" opacity="0.7" transform="rotate(20,26,42)"/>
    <ellipse cx="96" cy="38" rx="2.5" ry="4" fill="#60a5fa" opacity="0.7" transform="rotate(-20,96,38)"/>
    <ellipse cx="15" cy="58" rx="2" ry="3.5" fill="#60a5fa" opacity="0.6" transform="rotate(10,15,58)"/>
    {/* shadow */}
    <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
    {/* body */}
    <rect x="34" y="78" width="52" height="52" rx="10" fill="#dc2626"/>
    {/* collar */}
    <polygon points="60,84 52,78 68,78" fill="#b91c1c"/>
    {/* tie — loose and askew */}
    <polygon points="60,84 54,97 60,100 66,97" fill="#f5a623" transform="rotate(8,60,90)"/>
    <polygon points="57,82 63,82 62,88 58,88" fill="#f5a623" transform="rotate(8,60,85)"/>
    {/* left arm on head */}
    <rect x="10" y="40" width="28" height="11" rx="5" fill="#fbbf7a" transform="rotate(-30,24,46)"/>
    {/* right arm on head */}
    <rect x="82" y="40" width="28" height="11" rx="5" fill="#fbbf7a" transform="rotate(30,96,46)"/>
    {/* left hand */}
    <circle cx="13" cy="34" r="8" fill="#fbbf7a"/>
    {/* right hand */}
    <circle cx="107" cy="34" r="8" fill="#fbbf7a"/>
    {/* neck */}
    <rect x="52" y="62" width="16" height="18" rx="4" fill="#fbbf7a"/>
    {/* head */}
    <ellipse cx="60" cy="50" rx="26" ry="26" fill="#fbbf7a"/>
    {/* hair — disheveled */}
    <rect x="36" y="24" width="48" height="12" rx="6" fill="#92400e"/>
    <ellipse cx="42" cy="19" rx="8" ry="10" fill="#92400e" transform="rotate(-25,42,19)"/>
    <ellipse cx="60" cy="16" rx="6" ry="9" fill="#92400e"/>
    <ellipse cx="77" cy="22" rx="9" ry="8" fill="#92400e" transform="rotate(30,77,22)"/>
    {/* wild hair strand */}
    <path d="M38 26 Q30 15 36 10" stroke="#92400e" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <path d="M82 26 Q90 12 86 7" stroke="#92400e" strokeWidth="5" fill="none" strokeLinecap="round"/>
    {/* wide open eyes — whites showing */}
    <ellipse cx="46" cy="47" rx="9" ry="10" fill="white"/>
    <ellipse cx="74" cy="47" rx="9" ry="10" fill="white"/>
    <circle cx="46" cy="48" r="5" fill="#1e293b"/>
    <circle cx="74" cy="48" r="5" fill="#1e293b"/>
    <circle cx="44" cy="46" r="1.5" fill="white"/>
    <circle cx="72" cy="46" r="1.5" fill="white"/>
    {/* panic eyebrows */}
    <path d="M38 38 Q46 33 54 37" stroke="#92400e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M66 37 Q74 33 82 38" stroke="#92400e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* open screaming mouth */}
    <ellipse cx="60" cy="64" rx="11" ry="9" fill="#1e293b"/>
    <ellipse cx="60" cy="62" rx="9" ry="6" fill="#ef4444" opacity="0.8"/>
    {/* teeth */}
    <rect x="53" y="57" width="5" height="5" rx="1" fill="white"/>
    <rect x="59" y="57" width="5" height="5" rx="1" fill="white"/>
    {/* rosy panicked cheeks */}
    <ellipse cx="38" cy="58" rx="7" ry="5" fill="#f87171" opacity="0.45"/>
    <ellipse cx="82" cy="58" rx="7" ry="5" fill="#f87171" opacity="0.45"/>
    {/* legs */}
    <rect x="39" y="126" width="16" height="12" rx="4" fill="#b91c1c"/>
    <rect x="65" y="126" width="16" height="12" rx="4" fill="#b91c1c"/>
    {/* shoes */}
    <ellipse cx="47" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <ellipse cx="73" cy="138" rx="10" ry="4" fill="#1e293b"/>
    {/* chart arrow DOWN on shirt */}
    <polyline points="41,95 48,104 55,99 68,112" stroke="#ff6b6b" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <polygon points="68,117 73,110 63,110" fill="#ff6b6b"/>
  </svg>
);

// Chill default bro — holding cash, normal pose
const MascotDefault = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    {/* shadow */}
    <ellipse cx="60" cy="134" rx="28" ry="5" fill="#1a1a1a" opacity="0.3"/>
    {/* body */}
    <rect x="34" y="78" width="52" height="52" rx="10" fill="#2563eb"/>
    {/* collar */}
    <polygon points="60,84 52,78 68,78" fill="#1d4ed8"/>
    {/* tie */}
    <polygon points="60,84 56,100 60,104 64,100" fill="#f5a623"/>
    <polygon points="57,82 63,82 61,88 59,88" fill="#f5a623"/>
    {/* left arm holding cash */}
    <rect x="10" y="88" width="26" height="11" rx="5" fill="#fbbf7a" transform="rotate(-15,23,93)"/>
    {/* cash wad */}
    <rect x="6" y="75" width="26" height="17" rx="4" fill="#00e5a0"/>
    <rect x="8" y="77" width="22" height="13" rx="3" fill="#00c27a"/>
    <text x="19" y="87" textAnchor="middle" fontSize="8" fill="#004d35" fontWeight="bold" fontFamily="Arial">$$$</text>
    {/* right arm out */}
    <rect x="84" y="88" width="26" height="11" rx="5" fill="#fbbf7a" transform="rotate(15,97,93)"/>
    <circle cx="108" cy="92" r="7" fill="#fbbf7a"/>
    {/* neck */}
    <rect x="52" y="62" width="16" height="18" rx="4" fill="#fbbf7a"/>
    {/* head */}
    <ellipse cx="60" cy="50" rx="26" ry="26" fill="#fbbf7a"/>
    {/* hair */}
    <rect x="36" y="24" width="48" height="14" rx="7" fill="#92400e"/>
    <ellipse cx="45" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(-10,45,20)"/>
    <ellipse cx="60" cy="17" rx="6" ry="9" fill="#92400e"/>
    <ellipse cx="75" cy="20" rx="7" ry="10" fill="#92400e" transform="rotate(10,75,20)"/>
    {/* cool sunglasses */}
    <rect x="37" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
    <rect x="64" y="44" width="18" height="11" rx="5" fill="#1e293b" opacity="0.95"/>
    <line x1="55" y1="49" x2="64" y2="49" stroke="#1e293b" strokeWidth="2"/>
    <line x1="37" y1="49" x2="32" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
    <line x1="82" y1="49" x2="87" y2="47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
    {/* smirk */}
    <path d="M50 63 Q62 71 73 63" stroke="#c2410c" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* cheeks */}
    <ellipse cx="40" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.3"/>
    <ellipse cx="80" cy="60" rx="6" ry="4" fill="#f87171" opacity="0.3"/>
    {/* legs */}
    <rect x="39" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
    <rect x="65" y="126" width="16" height="12" rx="4" fill="#1d4ed8"/>
    {/* shoes */}
    <ellipse cx="47" cy="138" rx="10" ry="4" fill="#1e293b"/>
    <ellipse cx="73" cy="138" rx="10" ry="4" fill="#1e293b"/>
    {/* chart on shirt */}
    <polyline points="42,112 50,104 57,108 70,96" stroke="#00e5a0" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Mascot banner used in dashboard
function MascotBanner({ returnPct }) {
  const isPos   = returnPct >= 0;
  const isBig   = Math.abs(returnPct) >= 5;
  const isNeg   = returnPct < 0;
  const quote   = isPos && isBig ? "WE ARE SO BACK! 🚀💸"
    : isPos ? "Looking good bro! 📈"
    : isNeg && isBig ? "IT'S FINE. IT'S FINE. 😭"
    : "Could be worse bro... 😬";

  return (
    <div style={{
      display:"flex", alignItems:"center", gap:16,
      background: isPos ? "rgba(0,229,160,0.07)" : "rgba(255,59,92,0.07)",
      border: `1px solid ${isPos ? "rgba(0,229,160,0.2)" : "rgba(255,59,92,0.2)"}`,
      borderRadius:16, padding:"14px 18px", marginBottom:14, overflow:"hidden", position:"relative",
    }}>
      <div style={{flexShrink:0}}>
        {isPos && isBig ? <MascotHype size={80}/> : isNeg ? <MascotPanic size={80}/> : <MascotDefault size={80}/>}
      </div>
      <div>
        <div style={{fontSize:13, color: isPos ? "#00e5a0" : "#ff3b5c", fontWeight:700, marginBottom:4}}>{quote}</div>
        <div style={{fontSize:11, color:"#555"}}>
          {isPos ? `You're up ${fmtPct(returnPct)} overall — keep it going!` : `Down ${fmtPct(returnPct)} but there's still time.`}
        </div>
      </div>
    </div>
  );
}

// ── CSS ────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body,#root{height:100%;width:100%;}
:root{
  --bg:#000;--surface:#0a0a0a;--surface2:#111;--surface3:#181818;
  --border:#1f1f1f;--border2:#2a2a2a;
  --accent:#00e5a0;--accent-dim:rgba(0,229,160,0.12);
  --gold:#f5a623;--red:#ff3b5c;--green:#00e5a0;
  --text:#f0f0f0;--muted:#555;--dim:#222;
  --font-display:'Bebas Neue',sans-serif;
  --font-body:'Syne',sans-serif;
  --font-mono:'JetBrains Mono',monospace;
  --nav-h:60px;--safe-bottom:env(safe-area-inset-bottom,0px);
}
body{background:var(--bg);color:var(--text);font-family:var(--font-body);overscroll-behavior:none;-webkit-tap-highlight-color:transparent;}
.app{display:flex;flex-direction:column;height:100dvh;overflow:hidden;}
.main-scroll{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:16px 16px calc(var(--nav-h) + var(--safe-bottom) + 16px);}

/* NAV */
.bottom-nav{position:fixed;bottom:0;left:0;right:0;height:calc(var(--nav-h) + var(--safe-bottom));background:rgba(0,0,0,0.96);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-top:1px solid var(--border);display:flex;align-items:flex-start;padding-top:8px;padding-bottom:var(--safe-bottom);z-index:200;}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:4px 0;position:relative;}
.nav-icon{font-size:20px;line-height:1;transition:transform 0.18s;}
.nav-label{font-size:9px;letter-spacing:0.5px;text-transform:uppercase;color:var(--muted);font-weight:600;transition:color 0.15s;}
.nav-item.active .nav-icon{transform:scale(1.18);}
.nav-item.active .nav-label{color:var(--accent);}
.nav-badge{position:absolute;top:-2px;right:calc(50% - 18px);background:var(--red);color:white;font-size:8px;font-weight:700;width:14px;height:14px;border-radius:50%;display:flex;align-items:center;justify-content:center;}
.sidebar-logo{display:none;}
.sidebar-user{display:none;}

/* CARDS */
.card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px;overflow:hidden;}
.card-sm{padding:12px;}
.card-title{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:12px;font-weight:600;}
.section-gap{margin-bottom:14px;}
.grid-stat{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:10px;}

/* HEADER */
.page-header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;padding-top:4px;}
.page-title{font-family:var(--font-display);font-size:32px;letter-spacing:2px;line-height:1;}
.page-sub{font-size:11px;color:var(--muted);margin-top:2px;}
.league-chip{background:var(--surface2);border:1px solid var(--border2);border-radius:20px;padding:5px 12px;font-size:10px;font-weight:600;color:var(--gold);white-space:nowrap;}

/* STATS */
.stat-val{font-family:var(--font-mono);font-size:21px;font-weight:500;line-height:1.1;}
.stat-lbl{font-size:10px;color:var(--muted);margin-top:3px;}
.stat-chg{font-family:var(--font-mono);font-size:11px;margin-top:6px;}
.pos{color:var(--green);}.neg{color:var(--red);}
.mono{font-family:var(--font-mono);}
.text-muted{color:var(--muted);font-size:11px;}

/* MATCHUP */
.matchup-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:18px;position:relative;overflow:hidden;}
.matchup-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--accent),var(--gold));}
.matchup-teams{display:flex;align-items:center;justify-content:space-between;gap:12px;}
.m-player{text-align:center;flex:1;}
.m-avatar{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;margin:0 auto 6px;}
.m-avatar.me{background:var(--accent);color:#000;box-shadow:0 0 20px rgba(0,229,160,0.3);}
.m-avatar.opp{background:#1a1a1a;color:var(--text);}
.m-name{font-size:12px;font-weight:600;}
.m-gain{font-family:var(--font-display);font-size:26px;letter-spacing:1px;margin-top:2px;}
.m-vs{font-family:var(--font-display);font-size:18px;color:var(--muted);letter-spacing:3px;}
.matchup-footer{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:12px;border-top:1px solid var(--border);}
.badge-green{background:rgba(0,229,160,0.1);border:1px solid rgba(0,229,160,0.25);color:var(--accent);font-size:10px;padding:3px 9px;border-radius:20px;font-weight:700;}
.badge-gold{background:rgba(245,166,35,0.1);border:1px solid rgba(245,166,35,0.25);color:var(--gold);font-size:10px;padding:3px 9px;border-radius:20px;font-weight:700;}

/* CHART */
.mini-chart{display:flex;align-items:flex-end;gap:5px;height:56px;margin-top:8px;}
.bar{flex:1;border-radius:3px 3px 0 0;background:var(--accent);opacity:0.45;}
.bar.last{opacity:1;box-shadow:0 0 10px rgba(0,229,160,0.4);}
.chart-labels{display:flex;gap:5px;margin-top:4px;}
.chart-lbl{flex:1;text-align:center;font-size:8px;color:var(--muted);font-family:var(--font-mono);}

/* HOLDINGS */
.holding-row{display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border);gap:8px;}
.holding-row:last-child{border-bottom:none;}
.ticker-pill{background:var(--surface2);border:1px solid var(--border2);color:var(--accent);font-family:var(--font-mono);font-size:10px;padding:2px 7px;border-radius:4px;flex-shrink:0;}
.holding-left{display:flex;align-items:center;gap:8px;flex:1;min-width:0;}
.holding-name{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.holding-right{text-align:right;flex-shrink:0;}
.holding-val{font-family:var(--font-mono);font-size:13px;font-weight:500;}
.holding-chg{font-family:var(--font-mono);font-size:10px;margin-top:1px;}

/* MARKET */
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
.trade-btn{padding:6px 13px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;border:1px solid rgba(0,229,160,0.3);background:rgba(0,229,160,0.08);color:var(--accent);transition:all 0.15s;white-space:nowrap;}
.trade-btn:active{background:var(--accent);color:#000;}

/* STANDINGS */
.standing-row{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--border);position:relative;}
.standing-row:last-child{border-bottom:none;}
.standing-row.cutline{margin-top:14px;padding-top:20px;}
.standing-row.cutline::before{content:'— PLAYOFF CUTLINE —';position:absolute;top:-1px;left:0;right:0;font-size:8px;letter-spacing:1.5px;color:var(--gold);text-align:center;}
.rank-num{font-family:var(--font-mono);font-size:11px;color:var(--muted);width:18px;text-align:center;flex-shrink:0;}
.s-avatar{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0;}
.s-info{flex:1;min-width:0;}
.s-name{font-size:13px;font-weight:600;}
.s-record{font-family:var(--font-mono);font-size:10px;color:var(--muted);}
.s-right{text-align:right;flex-shrink:0;}
.s-val{font-family:var(--font-mono);font-size:12px;}
.s-ret{font-family:var(--font-mono);font-size:10px;margin-top:1px;}
.progress-bar{height:3px;background:var(--dim);border-radius:2px;overflow:hidden;margin-top:4px;}
.progress-fill{height:100%;background:linear-gradient(90deg,var(--accent),var(--gold));border-radius:2px;}

/* BRACKET */
.bracket-wrap{overflow-x:auto;padding-bottom:8px;}
.bracket{display:flex;gap:20px;min-width:320px;padding:8px 0;}
.bracket-round{display:flex;flex-direction:column;min-width:136px;}
.bracket-round-title{font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:10px;text-align:center;font-weight:600;}
.bracket-match{background:var(--surface2);border:1px solid var(--border);border-radius:10px;overflow:hidden;margin-bottom:14px;}
.bracket-team{padding:9px 11px;display:flex;justify-content:space-between;align-items:center;font-size:11px;border-bottom:1px solid var(--border);}
.bracket-team:last-child{border-bottom:none;}
.bracket-team.winner{background:rgba(0,229,160,0.08);color:var(--accent);font-weight:600;}
.bracket-team.tbd{color:var(--muted);font-style:italic;}
.bracket-score{font-family:var(--font-mono);font-size:10px;}
.bracket-arrow{display:flex;align-items:center;color:var(--dim);font-size:16px;padding-top:22px;}

/* COMMISSIONER */
.comm-section{margin-bottom:14px;}
.toggle-row{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border);}
.toggle-row:last-child{border-bottom:none;}
.toggle-lbl{font-size:13px;font-weight:500;}
.toggle-desc{font-size:10px;color:var(--muted);margin-top:2px;}
.toggle{width:42px;height:24px;border-radius:12px;background:var(--dim);border:none;cursor:pointer;position:relative;transition:background 0.2s;flex-shrink:0;}
.toggle.on{background:var(--accent);}
.toggle::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:white;transition:transform 0.2s;}
.toggle.on::after{transform:translateX(18px);}
.num-input{background:var(--surface2);border:1px solid var(--border2);border-radius:8px;padding:6px 10px;color:var(--text);font-family:var(--font-mono);font-size:13px;width:72px;outline:none;text-align:center;-webkit-appearance:none;}
.num-input:focus{border-color:var(--accent);}
.sel-input{background:var(--surface2);border:1px solid var(--border2);border-radius:8px;padding:7px 10px;color:var(--text);font-size:12px;outline:none;cursor:pointer;}

/* CHAT */
.chat-wrap{display:flex;flex-direction:column;height:calc(100dvh - calc(var(--nav-h) + var(--safe-bottom)));}
.chat-header{padding:14px 16px 12px;border-bottom:1px solid var(--border);flex-shrink:0;}
.chat-messages{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 16px;display:flex;flex-direction:column;gap:10px;}
.msg-row{display:flex;gap:8px;align-items:flex-end;}
.msg-row.me{flex-direction:row-reverse;}
.msg-av{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;flex-shrink:0;}
.msg-bubble{max-width:74%;background:var(--surface2);border:1px solid var(--border);border-radius:16px;padding:9px 12px;border-bottom-left-radius:4px;font-size:13px;line-height:1.45;}
.msg-row.me .msg-bubble{background:rgba(0,229,160,0.1);border-color:rgba(0,229,160,0.2);border-bottom-right-radius:4px;border-bottom-left-radius:16px;}
.msg-name{font-size:9px;font-weight:700;margin-bottom:3px;letter-spacing:0.3px;}
.msg-time{font-size:9px;color:var(--muted);margin-top:4px;}
.msg-gif{border-radius:10px;max-width:100%;max-height:170px;object-fit:cover;display:block;}
.gif-bubble{background:transparent!important;border:none!important;padding:0!important;}

/* CHAT INPUT */
.chat-input-area{flex-shrink:0;background:var(--bg);border-top:1px solid var(--border);padding:10px 12px calc(10px + var(--safe-bottom));}
.chat-toolbar{display:flex;gap:6px;margin-bottom:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none;}
.chat-toolbar::-webkit-scrollbar{display:none;}
.toolbar-btn{background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:5px 10px;font-size:12px;cursor:pointer;white-space:nowrap;flex-shrink:0;color:var(--text);}
.toolbar-btn.panel-open{border-color:var(--accent);background:var(--accent-dim);}
.chat-input-row{display:flex;gap:8px;align-items:flex-end;}
.chat-input{flex:1;background:var(--surface2);border:1px solid var(--border);border-radius:22px;padding:10px 14px;color:var(--text);font-size:14px;font-family:var(--font-body);outline:none;resize:none;max-height:100px;min-height:40px;line-height:1.4;-webkit-appearance:none;}
.chat-input:focus{border-color:var(--accent);}
.send-btn{width:40px;height:40px;border-radius:50%;background:var(--accent);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:16px;color:#000;flex-shrink:0;}
.send-btn:active{transform:scale(0.9);}
.send-btn:disabled{background:var(--dim);color:var(--muted);}

/* PICKERS */
.picker-panel{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;margin-bottom:8px;}
.picker-title{font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:10px;font-weight:600;}
.emoji-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;}
.emoji-btn{background:var(--surface2);border:none;border-radius:8px;padding:7px;font-size:18px;cursor:pointer;text-align:center;}
.emoji-btn:active{transform:scale(0.88);}
.gif-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
.gif-item{border-radius:10px;overflow:hidden;cursor:pointer;aspect-ratio:16/9;position:relative;border:2px solid transparent;}
.gif-item:active{border-color:var(--accent);}
.gif-item img{width:100%;height:100%;object-fit:cover;display:block;}
.gif-label{position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,0.65);font-size:9px;text-align:center;padding:3px;color:white;}

/* TRADE MODAL */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);z-index:500;display:flex;align-items:flex-end;justify-content:center;}
.modal{background:var(--surface);border:1px solid var(--border2);border-radius:24px 24px 0 0;padding:20px 20px calc(20px + var(--safe-bottom));width:100%;max-width:480px;}
.modal-handle{width:36px;height:4px;background:var(--border2);border-radius:2px;margin:0 auto 18px;}
.modal-title{font-family:var(--font-display);font-size:26px;letter-spacing:2px;margin-bottom:16px;}
.tabs{display:flex;gap:4px;background:var(--surface2);border-radius:10px;padding:3px;margin-bottom:14px;}
.tab{flex:1;padding:8px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;color:var(--muted);border:none;background:none;text-align:center;letter-spacing:0.5px;}
.tab.active-buy{background:var(--accent);color:#000;}
.tab.active-sell{background:var(--red);color:white;}
.form-lbl{font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:6px;display:block;font-weight:600;}
.form-input{width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:12px 14px;color:var(--text);font-size:15px;font-family:var(--font-body);outline:none;-webkit-appearance:none;margin-bottom:14px;}
.form-input:focus{border-color:var(--accent);}
.trade-preview{background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:14px;}
.preview-row{display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;}
.preview-row:last-child{margin:8px 0 0;padding-top:8px;border-top:1px solid var(--border);font-weight:600;font-size:13px;}
.btn-full{width:100%;padding:14px;border-radius:12px;font-size:15px;font-weight:700;cursor:pointer;border:none;letter-spacing:0.5px;}
.btn-buy{background:var(--accent);color:#000;}
.btn-sell{background:var(--red);color:white;}
.btn-ghost{background:var(--surface2);color:var(--muted);border:1px solid var(--border);margin-top:8px;font-size:14px;}

/* TOAST */
.toast{position:fixed;bottom:calc(var(--nav-h) + var(--safe-bottom) + 14px);left:50%;transform:translateX(-50%);background:var(--surface);border:1px solid var(--accent);border-radius:12px;padding:10px 18px;font-size:13px;z-index:999;white-space:nowrap;box-shadow:0 8px 32px rgba(0,0,0,0.6);}

/* DESKTOP */
@media(min-width:768px){
  .grid-stat{grid-template-columns:repeat(4,1fr);}
  .grid-2{grid-template-columns:1fr 1fr;gap:14px;}
}
@media(min-width:1024px){
  .bottom-nav{left:0;width:220px;top:0;right:auto;height:100dvh;flex-direction:column;border-top:none;border-right:1px solid var(--border);padding:0 0 20px;align-items:stretch;}
  .nav-item{flex:none;flex-direction:row;justify-content:flex-start;padding:10px 20px;gap:12px;align-items:center;border-left:3px solid transparent;}
  .nav-item.active{background:rgba(0,229,160,0.06);border-left-color:var(--accent);}
  .nav-label{font-size:13px;letter-spacing:0.2px;text-transform:none;}
  .nav-icon{font-size:17px;}
  .nav-badge{top:50%;right:20px;transform:translateY(-50%);}
  .sidebar-logo{display:flex;flex-direction:column;padding:20px;border-bottom:1px solid var(--border);margin-bottom:6px;align-items:flex-start;}
  .logo-lockup{display:flex;align-items:center;gap:10px;}
  .logo-main{font-family:var(--font-display);font-size:26px;letter-spacing:3px;color:var(--accent);line-height:1;}
  .logo-sub{font-size:8px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;margin-top:3px;}
  .sidebar-user{display:flex;margin:auto 12px 0;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:10px 12px;align-items:center;gap:10px;}
  .su-av{width:30px;height:30px;border-radius:50%;background:#00e5a033;color:var(--accent);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0;}
  .su-name{font-size:12px;font-weight:600;}
  .su-role{font-size:9px;color:var(--muted);}
  .main-scroll{margin-left:220px;padding:28px 32px 32px;}
  .chat-wrap{height:100dvh;margin-left:220px;}
  .modal-overlay{align-items:center;}
  .modal{border-radius:20px;padding:24px;max-width:420px;}
  .page-title{font-size:38px;}
}
`;

// ── Small helper components ────────────────────────────────────────────────
function MiniChart({ data }) {
  const max = Math.max(...data.map(d=>d.value));
  const min = Math.min(...data.map(d=>d.value));
  return (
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
function Toggle({on,onToggle}){
  return <button className={`toggle${on?" on":""}`} onClick={onToggle}/>;
}

// ── Pages ──────────────────────────────────────────────────────────────────
function Dashboard({onTrade}){
  const returnPct = 14.82;
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">HOME BASE</div>
          <div className="page-sub">Week 4 of 12 · Wall Street Wolves</div>
        </div>
        <div className="league-chip">👑 Rank #1</div>
      </div>

      <MascotBanner returnPct={returnPct}/>

      <div className="grid-stat section-gap">
        {[
          {lbl:"Portfolio", val:"$114,820", chg:"+14.82%",       pos:true },
          {lbl:"This Week", val:"+3.21%",   chg:"vs opp +1.87%", pos:true },
          {lbl:"Record",    val:"3 – 0",    chg:"Undefeated 🔥",  pos:true },
          {lbl:"Cash Left", val:"$12,400",  chg:"available",      pos:null },
        ].map((s,i)=>(
          <div key={i} className="card card-sm">
            <div className="stat-lbl">{s.lbl}</div>
            <div className={`stat-val${s.pos===true?" pos":s.pos===false?" neg":""}`}>{s.val}</div>
            <div className={`stat-chg ${s.pos===true?"pos":s.pos===false?"neg":"text-muted"}`}>{s.chg}</div>
          </div>
        ))}
      </div>

      <div className="matchup-card section-gap">
        <div className="card-title">⚔️ Week 4 Matchup</div>
        <div className="matchup-teams">
          <div className="m-player">
            <div className="m-avatar me">KR</div>
            <div className="m-name">Kristofer</div>
            <div className="m-gain pos">+3.21%</div>
          </div>
          <div className="m-vs">VS</div>
          <div className="m-player">
            <div className="m-avatar opp">JT</div>
            <div className="m-name">Jake T.</div>
            <div className="m-gain neg">+1.87%</div>
          </div>
        </div>
        <div className="matchup-footer">
          <span className="badge-green">⚡ WINNING +1.34%</span>
          <span className="badge-gold">3 days left</span>
        </div>
      </div>

      <div className="card section-gap">
        <div className="card-title">📈 Portfolio Growth</div>
        <div className="stat-val pos">$114,820</div>
        <div className="stat-chg pos">+$14,820 all-time return</div>
        <MiniChart data={WEEKLY_DATA}/>
      </div>

      <div className="card">
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
          <div className="card-title" style={{margin:0}}>💼 My Holdings</div>
          <button className="trade-btn" onClick={()=>onTrade(null)}>+ Trade</button>
        </div>
        {MOCK_HOLDINGS.map(h=>{
          const gl    = (h.current-h.avg_cost)*h.shares;
          const glPct = ((h.current-h.avg_cost)/h.avg_cost)*100;
          return (
            <div key={h.ticker} className="holding-row">
              <div className="holding-left">
                <span className="ticker-pill">{h.ticker}</span>
                <span className="holding-name">{h.name}</span>
              </div>
              <div className="holding-right">
                <div className={`holding-val ${gl>=0?"pos":"neg"}`}>{gl>=0?"+":""}{fmt$(gl)}</div>
                <div className={`holding-chg ${h.change_pct>=0?"pos":"neg"}`}>Today {fmtPct(h.change_pct)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Market({onTrade}){
  const [search,setSearch]=useState("");
  const filtered=MOCK_STOCKS.filter(s=>
    s.ticker.toLowerCase().includes(search.toLowerCase())||
    s.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">MARKET</div><div className="page-sub">Tap Trade · fake money, real prices</div></div>
      </div>
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input className="search-bar" placeholder="Stocks, ETFs, crypto..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      <div className="card">
        {filtered.map(s=>(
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
      </div>
    </div>
  );
}

function Standings(){
  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">STANDINGS</div><div className="page-sub">Top 4 make playoffs · Week 4</div></div>
      </div>
      <div className="card section-gap">
        <div className="card-title">🏅 League Table</div>
        {MOCK_PLAYERS.map((p,i)=>(
          <div key={p.id} className={`standing-row${i===4?" cutline":""}`}>
            <div className="rank-num">{i===0?"🏆":p.rank}</div>
            <div className="s-avatar" style={{background:p.color+"22",color:p.color}}>{p.avatar}</div>
            <div className="s-info">
              <div className="s-name">{p.name}</div>
              <div className="s-record">{p.record}</div>
            </div>
            <div className="s-right">
              <div className="s-val">{fmt$(p.portfolio_value)}</div>
              <div className={`s-ret ${p.return_pct>=0?"pos":"neg"}`}>{fmtPct(p.return_pct)}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-title">⭐ Profit Race</div>
        <div className="text-muted" style={{marginBottom:12}}>Overall return leaderboard · bonus at season end</div>
        {MOCK_PLAYERS.map(p=>(
          <div key={p.id} style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontSize:12}}>{p.avatar} {p.name}</span>
              <span className={`mono ${p.return_pct>=0?"pos":"neg"}`} style={{fontSize:12}}>{fmtPct(p.return_pct)}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{width:`${Math.max(2,((p.return_pct+10)/26)*100)}%`,background:p.color}}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bracket(){
  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">BRACKET</div><div className="page-sub">Top 4 qualify · Starts Week 13</div></div>
      </div>
      <div className="card section-gap">
        <div className="card-title">🏆 Projected Playoff Bracket</div>
        <div className="bracket-wrap">
          <div className="bracket">
            <div className="bracket-round">
              <div className="bracket-round-title">Semis · Wk 13</div>
              <div className="bracket-match">
                <div className="bracket-team winner"><span>👑 Kristofer</span><span className="bracket-score">#1</span></div>
                <div className="bracket-team tbd"><span>Devon L.</span><span className="bracket-score">#4</span></div>
              </div>
              <div className="bracket-match">
                <div className="bracket-team"><span>Maria S.</span><span className="bracket-score">#2</span></div>
                <div className="bracket-team tbd"><span>Jake T.</span><span className="bracket-score">#3</span></div>
              </div>
            </div>
            <div className="bracket-arrow">→</div>
            <div className="bracket-round">
              <div className="bracket-round-title">Finals · Wk 14</div>
              <div className="bracket-match" style={{marginTop:34}}>
                <div className="bracket-team tbd"><span>Winner SF1</span><span className="bracket-score">TBD</span></div>
                <div className="bracket-team tbd"><span>Winner SF2</span><span className="bracket-score">TBD</span></div>
              </div>
            </div>
            <div className="bracket-arrow">→</div>
            <div className="bracket-round">
              <div className="bracket-round-title">Champion</div>
              <div className="bracket-match" style={{marginTop:58}}>
                <div className="bracket-team tbd" style={{justifyContent:"center",padding:"18px 12px",fontSize:28}}>🏆</div>
              </div>
            </div>
          </div>
        </div>
        <div style={{marginTop:12,padding:"10px 14px",background:"rgba(245,166,35,0.06)",border:"1px solid rgba(245,166,35,0.18)",borderRadius:10}}>
          <span style={{fontSize:12,color:"var(--gold)",fontWeight:700}}>⭐ Profit Bonus · </span>
          <span className="text-muted">Highest overall return earns +20% seeding bonus</span>
        </div>
      </div>
    </div>
  );
}

function Commissioner(){
  const [rules,setRules]=useState({
    short_selling:false,crypto_allowed:true,penny_stocks:false,commissioner_veto:true,
    max_trades:5,min_holdings:3,max_single_pct:30,sector_cap:40,
    scoring:"pct_gain",profit_bonus:20,playoff_seeding:"combined",trading_window:"Mon-Fri",
  });
  const [saved,setSaved]=useState(false);
  const toggle=k=>setRules(r=>({...r,[k]:!r[k]}));
  const setNum=(k,v)=>setRules(r=>({...r,[k]:Number(v)}));
  const setStr=(k,v)=>setRules(r=>({...r,[k]:v}));
  const sections=[
    {title:"⚙️ League Setup",rows:[
      {lbl:"Season Length",   desc:"Regular season weeks",   type:"num",k:"season_length",val:12},
      {lbl:"Starting Bankroll",desc:"Fake $ per player",     type:"num",k:"bankroll",val:100000},
      {lbl:"Playoff Teams",   desc:"Teams that qualify",     type:"sel",k:"playoff_size",opts:["4","6","8"],val:"4"},
    ]},
    {title:"🔀 Trading Rules",rows:[
      {lbl:"Short Selling",      desc:"Allow shorting stocks", type:"toggle",k:"short_selling"},
      {lbl:"Crypto Allowed",     desc:"BTC, ETH, etc.",        type:"toggle",k:"crypto_allowed"},
      {lbl:"Penny Stocks",       desc:"Allow stocks under $5", type:"toggle",k:"penny_stocks"},
      {lbl:"Commissioner Veto",  desc:"You can reject trades", type:"toggle",k:"commissioner_veto"},
    ]},
    {title:"📏 Limits",rows:[
      {lbl:"Max Trades / Week",  desc:"Per player",                    type:"num",k:"max_trades"},
      {lbl:"Min Holdings",       desc:"Must hold at least X",          type:"num",k:"min_holdings"},
      {lbl:"Max Single Stock %", desc:"Max portfolio concentration",   type:"num",k:"max_single_pct"},
      {lbl:"Sector Cap %",       desc:"Max in any one sector",         type:"num",k:"sector_cap"},
    ]},
    {title:"🎯 Scoring",rows:[
      {lbl:"Weekly Scoring",  desc:"How matchup winner is decided", type:"sel",k:"scoring",        opts:["pct_gain","dollar_gain","points"],  val:rules.scoring},
      {lbl:"Profit Bonus %",  desc:"Weight at season end",          type:"num",k:"profit_bonus"},
      {lbl:"Playoff Seeding", desc:"How seeds are determined",      type:"sel",k:"playoff_seeding",opts:["record","return","combined"],       val:rules.playoff_seeding},
      {lbl:"Trading Window",  desc:"Which days trades allowed",     type:"sel",k:"trading_window", opts:["Mon-Fri","Mon-Wed","Anytime"],      val:rules.trading_window},
    ]},
  ];
  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">SETTINGS</div><div className="page-sub">Commissioner controls · Wall Street Wolves</div></div>
      </div>
      {sections.map((sec,si)=>(
        <div key={si} className="card comm-section">
          <div className="card-title">{sec.title}</div>
          {sec.rows.map((row,ri)=>(
            <div key={ri} className="toggle-row">
              <div>
                <div className="toggle-lbl">{row.lbl}</div>
                <div className="toggle-desc">{row.desc}</div>
              </div>
              {row.type==="toggle"&&<Toggle on={!!rules[row.k]} onToggle={()=>toggle(row.k)}/>}
              {row.type==="num"   &&<input type="number" className="num-input" value={rules[row.k]??row.val} onChange={e=>setNum(row.k,e.target.value)}/>}
              {row.type==="sel"   &&<select className="sel-input" value={rules[row.k]??row.val} onChange={e=>setStr(row.k,e.target.value)}>{row.opts.map(o=><option key={o}>{o}</option>)}</select>}
            </div>
          ))}
        </div>
      ))}
      <button className="btn-full btn-buy" style={{borderRadius:12}}
        onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2500);}}>
        Save All Settings
      </button>
      {saved&&<div className="toast">✅ Settings saved!</div>}
    </div>
  );
}

function Chat(){
  const [messages,setMessages]=useState(INIT_MESSAGES);
  const [text,setText]=useState("");
  const [showEmoji,setShowEmoji]=useState(false);
  const [showGif,setShowGif]=useState(false);
  const bottomRef=useRef(null);
  const inputRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);
  const send=override=>{
    const msg=override||text.trim(); if(!msg)return;
    setMessages(m=>[...m,{id:Date.now(),userId:1,user:"Kristofer",avatar:"KR",color:"#00e5a0",text:msg,time:"Just now",type:"text"}]);
    setText("");setShowEmoji(false);setShowGif(false);
  };
  const sendGif=gif=>{
    setMessages(m=>[...m,{id:Date.now(),userId:1,user:"Kristofer",avatar:"KR",color:"#00e5a0",gifUrl:gif.url,time:"Just now",type:"gif"}]);
    setShowGif(false);
  };
  const addEmoji=e=>{setText(t=>t+e);setShowEmoji(false);inputRef.current?.focus();};
  const handleKey=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}};
  return (
    <div className="chat-wrap">
      <div className="chat-header">
        <div className="page-title" style={{fontSize:26}}>SMACK TALK 💬</div>
        <div className="page-sub">Wall Street Wolves · {MOCK_PLAYERS.length} members</div>
      </div>
      <div className="chat-messages">
        {messages.map(msg=>{
          const isMe=msg.userId===1;
          return (
            <div key={msg.id} className={`msg-row${isMe?" me":""}`}>
              {!isMe&&<div className="msg-av" style={{background:msg.color+"33",color:msg.color}}>{msg.avatar}</div>}
              <div>
                {!isMe&&<div className="msg-name" style={{color:msg.color,marginLeft:4}}>{msg.user}</div>}
                {msg.type==="text"?(
                  <div className="msg-bubble">{msg.text}<div className="msg-time">{msg.time}</div></div>
                ):(
                  <div className="msg-bubble gif-bubble">
                    <img src={msg.gifUrl} alt="gif" className="msg-gif" loading="lazy"/>
                    <div className="msg-time" style={{paddingLeft:2,marginTop:4}}>{msg.time}</div>
                  </div>
                )}
              </div>
              {isMe&&<div className="msg-av" style={{background:"#00e5a022",color:"#00e5a0"}}>KR</div>}
            </div>
          );
        })}
        <div ref={bottomRef}/>
      </div>
      <div className="chat-input-area">
        {showEmoji&&(
          <div className="picker-panel">
            <div className="picker-title">Quick Emojis</div>
            <div className="emoji-grid">
              {QUICK_EMOJIS.map(e=><button key={e} className="emoji-btn" onClick={()=>addEmoji(e)}>{e}</button>)}
            </div>
          </div>
        )}
        {showGif&&(
          <div className="picker-panel">
            <div className="picker-title">Send a GIF</div>
            <div className="gif-grid">
              {TENOR_GIFS.map(g=>(
                <div key={g.id} className="gif-item" onClick={()=>sendGif(g)}>
                  <img src={g.url} alt={g.label} loading="lazy"/>
                  <div className="gif-label">{g.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="chat-toolbar">
          <button className={`toolbar-btn${showEmoji?" panel-open":""}`} onClick={()=>{setShowEmoji(v=>!v);setShowGif(false);}}>😄 Emoji</button>
          <button className={`toolbar-btn${showGif?" panel-open":""}`}   onClick={()=>{setShowGif(v=>!v);setShowEmoji(false);}}>🎬 GIF</button>
          {["🔥 LFG!","💀 RIP","📈 Mooning","🤡 L take","👑 No cap","🚀 Send it"].map(s=>(
            <button key={s} className="toolbar-btn" onClick={()=>send(s)}>{s}</button>
          ))}
        </div>
        <div className="chat-input-row">
          <textarea ref={inputRef} className="chat-input" placeholder="Talk your trash..." value={text}
            onChange={e=>setText(e.target.value)} onKeyDown={handleKey} rows={1}/>
          <button className="send-btn" onClick={()=>send()} disabled={!text.trim()}>➤</button>
        </div>
      </div>
    </div>
  );
}

function TradeModal({stock,onClose,onConfirm}){
  const [shares,setShares]=useState(1);
  const [action,setAction]=useState("buy");
  const s=stock||MOCK_STOCKS[0];
  const total=shares*s.price;
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-handle"/>
        <div className="modal-title">{action==="buy"?"BUY":"SELL"} {s.ticker}</div>
        <div className="tabs">
          <button className={`tab${action==="buy"?" active-buy":""}`}  onClick={()=>setAction("buy")}>Buy</button>
          <button className={`tab${action==="sell"?" active-sell":""}`} onClick={()=>setAction("sell")}>Sell</button>
        </div>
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
          <div className="preview-row"><span>{action==="buy"?"Total Cost":"Proceeds"}</span><span className="mono">{fmt$(total)}</span></div>
        </div>
        <button className={`btn-full ${action==="buy"?"btn-buy":"btn-sell"}`} onClick={()=>onConfirm(s,shares,action)}>
          Confirm {action==="buy"?"Buy":"Sell"} · {fmt$(total)}
        </button>
        <button className="btn-full btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("dashboard");
  const [tradeStock,setTradeStock]=useState(null);
  const [showTrade,setShowTrade]=useState(false);
  const [toast,setToast]=useState(null);
  const [chatBadge,setChatBadge]=useState(2);
  const openTrade=s=>{setTradeStock(s);setShowTrade(true);};
  const closeTrade=()=>setShowTrade(false);
  const confirmTrade=(s,shares,action)=>{
    setShowTrade(false);
    setToast(`${action==="buy"?"✅ Bought":"🔴 Sold"} ${shares}x ${s.ticker} · ${fmt$(shares*s.price)}`);
    setTimeout(()=>setToast(null),3000);
  };
  const navItems=[
    {key:"dashboard",    icon:"📊", label:"Home"      },
    {key:"market",       icon:"📈", label:"Market"    },
    {key:"standings",    icon:"🏅", label:"Standings" },
    {key:"bracket",      icon:"🏆", label:"Bracket"   },
    {key:"chat",         icon:"💬", label:"Chat",      badge:chatBadge},
    {key:"commissioner", icon:"⚙️", label:"Settings"  },
  ];
  const goTo=key=>{setPage(key);if(key==="chat")setChatBadge(0);};
  return (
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
            <div className="su-av">KR</div>
            <div>
              <div className="su-name">Kristofer</div>
              <div className="su-role">Commissioner</div>
            </div>
          </div>
        </nav>
        {page==="chat"?(
          <Chat/>
        ):(
          <div className="main-scroll">
            {page==="dashboard"    &&<Dashboard    onTrade={openTrade}/>}
            {page==="market"       &&<Market       onTrade={openTrade}/>}
            {page==="standings"    &&<Standings/>}
            {page==="bracket"      &&<Bracket/>}
            {page==="commissioner" &&<Commissioner/>}
          </div>
        )}
        {showTrade&&<TradeModal stock={tradeStock} onClose={closeTrade} onConfirm={confirmTrade}/>}
        {toast&&<div className="toast">{toast}</div>}
      </div>
    </>
  );
}