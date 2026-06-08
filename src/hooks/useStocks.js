import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_POLYGON_API_KEY;

const STOCKS = [
  { ticker: "AAPL",  name: "Apple Inc",       sector: "Technology" },
  { ticker: "MSFT",  name: "Microsoft",        sector: "Technology" },
  { ticker: "GOOGL", name: "Alphabet",         sector: "Technology" },
  { ticker: "AMZN",  name: "Amazon",           sector: "Consumer"   },
  { ticker: "META",  name: "Meta Platforms",   sector: "Technology" },
  { ticker: "NVDA",  name: "NVIDIA Corp",      sector: "Technology" },
  { ticker: "TSLA",  name: "Tesla Inc",        sector: "Consumer"   },
  { ticker: "AMD",   name: "AMD",              sector: "Technology" },
  { ticker: "NFLX",  name: "Netflix",          sector: "Technology" },
  { ticker: "JPM",   name: "JPMorgan Chase",   sector: "Finance"    },
  { ticker: "BAC",   name: "Bank of America",  sector: "Finance"    },
  { ticker: "DIS",   name: "Disney",           sector: "Consumer"   },
  { ticker: "UBER",  name: "Uber",             sector: "Technology" },
  { ticker: "COIN",  name: "Coinbase",         sector: "Finance"    },
  { ticker: "PLTR",  name: "Palantir",         sector: "Technology" },
  { ticker: "SOFI",  name: "SoFi",             sector: "Finance"    },
  { ticker: "GME",   name: "GameStop",         sector: "Consumer"   },
  { ticker: "SPY",   name: "S&P 500 ETF",      sector: "ETF"        },
  { ticker: "QQQ",   name: "Nasdaq ETF",       sector: "ETF"        },
  { ticker: "GLD",   name: "Gold ETF",         sector: "ETF"        },
];

const CRYPTO_WANTED = {
  "X:BTCUSD":  { display: "BTC",  name: "Bitcoin",   sector: "Crypto" },
  "X:ETHUSD":  { display: "ETH",  name: "Ethereum",  sector: "Crypto" },
  "X:SOLUSD":  { display: "SOL",  name: "Solana",    sector: "Crypto" },
  "X:DOGEUSD": { display: "DOGE", name: "Dogecoin",  sector: "Crypto" },
  "X:XRPUSD":  { display: "XRP",  name: "XRP",       sector: "Crypto" },
  "X:ADAUSD":  { display: "ADA",  name: "Cardano",   sector: "Crypto" },
  "X:AVAXUSD": { display: "AVAX", name: "Avalanche", sector: "Crypto" },
};

async function fetchOne(ticker) {
  try {
    const res = await fetch(
      `https://api.polygon.io/v2/aggs/ticker/${ticker}/prev?adjusted=true&apiKey=${API_KEY}`
    );
    const data = await res.json();
    const r = data.results?.[0];
    if (!r) return null;
    return {
      price:  r.c,
      open:   r.o,
      high:   r.h,
      low:    r.l,
      change: parseFloat((((r.c - r.o) / r.o) * 100).toFixed(2)),
    };
  } catch { return null; }
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function getCryptoData() {
  for (let daysBack = 1; daysBack <= 5; daysBack++) {
    const d = new Date();
    d.setDate(d.getDate() - daysBack);
    const dateStr = d.toISOString().split("T")[0];
    try {
      const res  = await fetch(
        `https://api.polygon.io/v2/aggs/grouped/locale/global/market/crypto/${dateStr}?adjusted=true&apiKey=${API_KEY}`
      );
      const data = await res.json();
      if (data.results && data.results.length > 0) return data.results;
    } catch { continue; }
  }
  return [];
}

export function useStocks() {
  const [stocks,      setStocks]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    const results = [];

    // fetch stocks one at a time with delay to respect rate limit
    for (let i = 0; i < STOCKS.length; i++) {
      const s    = STOCKS[i];
      const data = await fetchOne(s.ticker);
      if (data) {
        results.push({ ticker: s.ticker, name: s.name, sector: s.sector, ...data });
      }
      // wait 500ms between each call — stays under 5/min easily
      if (i < STOCKS.length - 1) await sleep(500);
    }

    // crypto — one grouped call
    try {
      const cryptoResults = await getCryptoData();
      cryptoResults.forEach(r => {
        if (CRYPTO_WANTED[r.T]) {
          const info   = CRYPTO_WANTED[r.T];
          const change = ((r.c - r.o) / r.o) * 100;
          results.push({
            ticker: info.display,
            name:   info.name,
            sector: info.sector,
            price:  r.c,
            open:   r.o,
            high:   r.h,
            low:    r.l,
            change: parseFloat(change.toFixed(2)),
          });
        }
      });
    } catch (e) {
      console.error("Crypto fetch error:", e);
    }

    results.sort((a, b) =>
      a.sector.localeCompare(b.sector) || a.ticker.localeCompare(b.ticker)
    );
    setStocks(results);
    setLastUpdated(new Date());
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 120000);
    return () => clearInterval(interval);
  }, []);

  return { stocks, loading, lastUpdated, refresh: fetchAll };
}

export async function getQuote(ticker) {
  try {
    const res  = await fetch(
      `https://api.polygon.io/v2/aggs/ticker/${ticker}/prev?adjusted=true&apiKey=${API_KEY}`
    );
    const data = await res.json();
    const r    = data.results?.[0];
    if (!r) return null;
    return {
      ticker,
      price:  r.c,
      change: parseFloat((((r.c - r.o) / r.o) * 100).toFixed(2)),
    };
  } catch { return null; }
}