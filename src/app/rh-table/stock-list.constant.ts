const currentList = [
  // --- Benchmark / Macro / Large-AUM ETFs ($10B+ AUM) ---
  'SPY', 'QQQ', 'IWM', 'DIA', 'VO',
  'XLF', 'XLE', 'XLU', 'XLB', 'XLI', 'XLV', 'XLP', 'XLY', 'XLK', 'XLC', 'XLRE',
  'HYG', 'SLV', 'GLD', 'IBIT', 'SOXL', 'TLT', 'SGOV',
  'VNQ', 'AGG', 'TIP', 'SHY', 'IEF', 'LQD', 'MUB', 'BNDX',
  'VEA', 'IEMG', 'EWJ', 'SCHD', 'QUAL', 'VBR', 'MTUM', 'USMV', 'PFF',

  // --- Tech / Semi / AI Infrastructure ---
  'AAPL', 'MSFT', 'GOOGL', 'META', 'NVDA', 'AMD', 'AVGO', 'TSM', 'QCOM',
  'AMAT', 'LRCX', 'ADI', 'MU', 'INTC', 'MRVL', 'SMCI', 'TXN', 'KLAC', 'MCHP',
  'ASML', 'ORCL', 'CRM', 'NOW', 'ADBE', 'PANW', 'CRWD', 'NET', 'OKTA', 'FTNT',
  'SNOW', 'PLTR', 'DDOG', 'ZS', 'DELL', 'ANET', 'VRT', 'GLW', 'COHR',
  'ACN', 'CSCO', 'IBM', 'INTU', 'CDNS', 'SNPS', 'ADSK', 'WDAY', 'EA', 'CTSH',
  'HPQ', 'NTAP', 'TER', 'NXPI', 'ON', 'ZM', 'MDB', 'HUBS', 'TYL', 'VRSK',
  'TRMB', 'SSNC', 'GDDY', 'PINS', 'SPOT', 'FICO', 'TTWO', 'MPWR', 'KEYS', 'PTC', 'ENTG',

  // --- Financials & Fintech ---
  'JPM', 'BAC', 'C', 'WFC', 'GS', 'MS', 'BLK', 'BX', 'APO', 'KKR', 'SCHW',
  'BRK.B', 'CME', 'SPGI', 'AXP', 'V', 'MA', 'PYPL', 'XYZ', 'COIN', 'HOOD',
  'SOFI', 'AFRM', 'COF',
  'PNC', 'USB', 'TFC', 'PGR', 'MMC', 'AON', 'ICE', 'MCO', 'AIG', 'MET', 'PRU',
  'TRV', 'ALL', 'AJG', 'CB', 'AFL', 'FIS', 'GPN', 'FITB', 'STT', 'IBKR',
  'TROW', 'NDAQ', 'CBOE', 'MSCI', 'NTRS', 'RJF', 'LPLA', 'ARES', 'CG',
  'MKL', 'WRB', 'ACGL', 'AMP', 'SYF', 'MTB', 'BR',

  // --- Healthcare & Biotech ---
  'LLY', 'NVO', 'UNH', 'JNJ', 'PFE', 'ABBV', 'MRK', 'BMY', 'GILD', 'AMGN',
  'TMO', 'ABT', 'MDT', 'SYK', 'VRTX', 'DHR', 'ISRG', 'BSX', 'MRNA', 'REGN',
  'CVS', 'CI', 'HUM', 'ELV', 'CNC', 'HCA', 'MCK', 'COR', 'CAH', 'ZTS', 'BDX',
  'EW', 'IDXX', 'RMD', 'BIIB', 'ILMN', 'DXCM', 'PODD', 'RPRX', 'NBIX', 'UTHR',
  'MOH', 'DGX', 'LH', 'IQV', 'COO', 'WAT', 'MTD', 'A',

  // --- Consumer Discretionary & Retail ---
  'TSLA', 'HD', 'LOW', 'MCD', 'SBUX', 'NKE', 'AMZN', 'BKNG', 'SHOP', 'DASH',
  'UBER', 'LULU', 'CVNA', 'CMG',
  'TJX', 'MAR', 'ORLY', 'AZO', 'ROST', 'YUM', 'DRI', 'DPZ', 'EXPE', 'RCL',
  'CCL', 'LVS', 'DKNG', 'GM', 'F', 'RIVN', 'APTV', 'ULTA', 'EBAY', 'BURL',
  'DECK', 'HLT',

  // --- Consumer Staples ---
  'PG', 'KO', 'PEP', 'CL', 'COST', 'MO', 'PM', 'WMT', 'TGT',
  'MDLZ', 'KDP', 'KHC', 'KMB', 'GIS', 'HSY', 'STZ', 'MNST', 'ADM', 'SYY', 'KR',
  'DG', 'K', 'CHD', 'EL',

  // --- Communications ---
  'DIS', 'NFLX', 'TMUS', 'T', 'VZ', 'CMCSA', 'CHTR',

  // --- International Single Names ---
  'BABA',

  // --- Industrial, Aerospace & Defense ---
  'CAT', 'DE', 'GE', 'HON', 'ETN', 'PWR', 'RTX', 'LMT', 'NOC', 'BA', 'UNP',
  'UPS', 'FDX', 'MMM', 'EMR', 'RKLB', 'ASTS',
  'ITW', 'GD', 'WM', 'RSG', 'NSC', 'CSX', 'PH', 'TT', 'CMI', 'PCAR', 'ODFL',
  'TDG', 'JCI', 'MSI', 'CARR', 'OTIS', 'ROK', 'GWW', 'URI', 'FAST', 'CTAS',
  'ADP', 'PAYX', 'LHX', 'LDOS', 'BAH', 'J', 'AXON', 'HWM', 'HEI', 'TDY',
  'AME', 'ROP', 'DOV', 'IR', 'XYL', 'VMC', 'MLM',

  // --- Energy, Utilities & Nuclear/Power ---
  'XOM', 'CVX', 'COP', 'OXY', 'SLB', 'HAL', 'DVN', 'EQT', 'CCJ', 'NEE', 'VST',
  'CEG', 'DUK', 'SO', 'GEV', 'TLN', 'NRG',
  'MPC', 'PSX', 'VLO', 'EOG', 'OKE', 'WMB', 'KMI', 'TRGP', 'LNG', 'FANG',
  'CTRA', 'BKR', 'ENB',
  'AEP', 'SRE', 'EXC', 'XEL', 'ED', 'PEG', 'WEC', 'ES', 'AEE', 'D', 'FE',
  'ETR', 'PPL', 'CMS', 'CNP', 'NI', 'ATO',

  // --- Materials ---
  'LIN', 'SHW', 'APD', 'ECL', 'NEM', 'SCCO', 'NUE', 'DOW', 'LYB', 'DD', 'PPG',
  'IFF', 'CTVA', 'CF', 'IP', 'PKG', 'AVY',

  // --- Real Estate (REITs) ---
  'AMT', 'PLD', 'CCI', 'EQIX', 'PSA', 'O', 'SPG', 'WELL', 'DLR', 'SBAC',
  'VICI', 'AVB', 'EQR', 'EXR', 'INVH', 'VTR', 'WY'
];

const shuffle = (array) => {
  let currentIndex = array.length, randomIndex;

  while (currentIndex > 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
};

export const CurrentStockList = shuffle(currentList).map(s => {
  return { ticker: s };
});

export const LongTermBuyList = [];
export const ShortTermBuyList = [];
