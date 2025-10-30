export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  shares?: number; // Number of shares owned
  marketCap?: number;
  peRatio?: number;
  high52Week?: number;
  low52Week?: number;
  dividendYield?: number;
  eps?: number;
  timeSeries?: TimeSeriesData[];
}

export interface TimeSeriesData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface AlphaVantageQuote {
  '01. symbol': string;
  '02. open': string;
  '03. high': string;
  '04. low': string;
  '05. price': string;
  '06. volume': string;
  '07. latest trading day': string;
  '08. previous close': string;
  '09. change': string;
  '10. change percent': string;
}

export interface AlphaVantageTimeSeries {
  'Meta Data': {
    '1. Information': string;
    '2. Symbol': string;
    '3. Last Refreshed': string;
    '4. Interval': string;
    '5. Output Size': string;
    '6. Time Zone': string;
  };
  'Time Series (5min)': {
    [key: string]: {
      '1. open': string;
      '2. high': string;
      '3. low': string;
      '4. close': string;
      '5. volume': string;
    };
  };
}

export interface AlphaVantageOverview {
  Symbol: string;
  Name: string;
  MarketCapitalization?: string;
  PERatio?: string;
  '52WeekHigh'?: string;
  '52WeekLow'?: string;
  DividendYield?: string;
  EPS?: string;
}

