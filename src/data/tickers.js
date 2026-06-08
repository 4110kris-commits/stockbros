export const INSTRUMENTS = [
  { ticker: "AAPL", name: "Apple Inc", sector: "Technology", polygonTicker: "AAPL", type: "stock" },
  { ticker: "MSFT", name: "Microsoft", sector: "Technology", polygonTicker: "MSFT", type: "stock" },
  { ticker: "GOOGL", name: "Alphabet", sector: "Technology", polygonTicker: "GOOGL", type: "stock" },
  { ticker: "AMZN", name: "Amazon", sector: "Consumer", polygonTicker: "AMZN", type: "stock" },
  { ticker: "META", name: "Meta Platforms", sector: "Technology", polygonTicker: "META", type: "stock" },
  { ticker: "NVDA", name: "NVIDIA Corp", sector: "Technology", polygonTicker: "NVDA", type: "stock" },
  { ticker: "TSLA", name: "Tesla Inc", sector: "Consumer", polygonTicker: "TSLA", type: "stock" },
  { ticker: "AMD", name: "AMD", sector: "Technology", polygonTicker: "AMD", type: "stock" },
  { ticker: "NFLX", name: "Netflix", sector: "Consumer", polygonTicker: "NFLX", type: "stock" },
  { ticker: "DIS", name: "Disney", sector: "Consumer", polygonTicker: "DIS", type: "stock" },
  { ticker: "JPM", name: "JPMorgan Chase", sector: "Finance", polygonTicker: "JPM", type: "stock" },
  { ticker: "V", name: "Visa", sector: "Finance", polygonTicker: "V", type: "stock" },
  { ticker: "MA", name: "Mastercard", sector: "Finance", polygonTicker: "MA", type: "stock" },
  { ticker: "COIN", name: "Coinbase", sector: "Finance", polygonTicker: "COIN", type: "stock" },
  { ticker: "PLTR", name: "Palantir", sector: "Technology", polygonTicker: "PLTR", type: "stock" },
  { ticker: "INTC", name: "Intel", sector: "Technology", polygonTicker: "INTC", type: "stock" },
  { ticker: "BAC", name: "Bank of America", sector: "Finance", polygonTicker: "BAC", type: "stock" },
  { ticker: "SPY", name: "S&P 500 ETF", sector: "ETF", polygonTicker: "SPY", type: "stock" },
  { ticker: "QQQ", name: "Nasdaq ETF", sector: "ETF", polygonTicker: "QQQ", type: "stock" },
  { ticker: "IWM", name: "Russell 2000 ETF", sector: "ETF", polygonTicker: "IWM", type: "stock" },
  { ticker: "BTC", name: "Bitcoin", sector: "Crypto", polygonTicker: "X:BTCUSD", type: "crypto" },
  { ticker: "ETH", name: "Ethereum", sector: "Crypto", polygonTicker: "X:ETHUSD", type: "crypto" },
  { ticker: "SOL", name: "Solana", sector: "Crypto", polygonTicker: "X:SOLUSD", type: "crypto" },
  { ticker: "DOGE", name: "Dogecoin", sector: "Crypto", polygonTicker: "X:DOGEUSD", type: "crypto" },
  { ticker: "XRP", name: "Ripple", sector: "Crypto", polygonTicker: "X:XRPUSD", type: "crypto" },
];

export const STOCK_INSTRUMENTS = INSTRUMENTS.filter(i => i.type === "stock");
export const CRYPTO_INSTRUMENTS = INSTRUMENTS.filter(i => i.type === "crypto");

const byTicker = Object.fromEntries(INSTRUMENTS.map(i => [i.ticker, i]));

export function getInstrument(ticker) {
  return byTicker[ticker] || null;
}

export function getPolygonTicker(ticker) {
  return byTicker[ticker]?.polygonTicker || ticker;
}
