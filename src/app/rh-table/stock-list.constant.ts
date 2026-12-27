const currentList = [
  // --- Benchmark / Macro / Leveraged ETFs ---
  'SPY', 'QQQ', 'IWM', 'DIA',
  'VO',              // mid-cap (S&P 400 / Vanguard Mid-Cap) — fills the size gap
  'XLF', 'XLE', 'XLU', 'XLB',
  'XLI', 'XLV', 'XLP', 'XLY', 'XLK', 'XLC', 'XLRE',  // completes all 11 sector SPDRs
  'HYG', 'SLV', 'GLD', 'IBIT',
  'ETHA',            // Ethereum — crypto beyond BTC
  'SOXL', 'TLT',
  'SGOV',            // 0-3mo T-bills — cash proxy

  // --- Tech / Semi / AI Infrastructure ---
  'AAPL', 'MSFT', 'GOOGL', 'META', 'NVDA', 'AMD', 'AVGO', 'TSM', 'QCOM',
  'AMAT', 'LRCX', 'ADI', 'MU', 'INTC', 'MRVL', 'SMCI', 'TXN', 'KLAC', 'MCHP',
  'ASML',            // the other irreplaceable semi name (lithography monopoly)
  'ORCL', 'CRM', 'NOW', 'ADBE', 'PANW', 'CRWD', 'NET', 'OKTA', 'FTNT', 'SNOW', 'PLTR',
  'DDOG', 'ZS', 'DELL', 'ANET', 'VRT', 'GLW', 'COHR',

  // --- Financials & Fintech ---
  'JPM', 'BAC', 'C', 'WFC', 'GS', 'MS', 'BLK', 'BX', 'APO', 'KKR', 'SCHW',
  'BRK.B',           // Berkshire — the biggest missing large-cap in the list
  'CME', 'SPGI', 'AXP', 'V', 'MA', 'PYPL', 'XYZ', 'COIN', 'HOOD', 'SOFI', 'AFRM', 'COF',

  // --- Healthcare & Biotech ---
  'LLY', 'NVO', 'UNH', 'JNJ', 'PFE', 'ABBV', 'MRK', 'BMY', 'GILD', 'AMGN',
  'TMO', 'ABT', 'MDT', 'SYK', 'VRTX', 'DHR', 'ISRG', 'BSX', 'MRNA', 'REGN',

  // --- Consumer Discretionary & Retail ---
  'TSLA', 'HD', 'LOW', 'MCD', 'SBUX', 'NKE', 'AMZN',
  'BKNG', 'SHOP', 'DASH', 'UBER', 'CAVA', 'CELH', 'LULU', 'CVNA', 'CMG',

  // --- Consumer Staples ---
  'PG', 'KO', 'PEP', 'CL', 'COST', 'MO', 'PM', 'WMT', 'TGT',

  // --- Communications ---
  'DIS', 'NFLX', 'TMUS', 'T', 'VZ', 'CMCSA',

  // --- International single names ---
  'BABA',            // China tech — your only EM single name beyond TSM/NVO

  // --- Industrial, Aerospace & Energy Infrastructure ---
  'CAT', 'DE', 'GE', 'HON', 'ETN', 'PWR', 'RTX', 'LMT', 'NOC', 'BA', 'UNP',
  'UPS', 'FDX', 'MMM', 'EMR', 'RKLB', 'ASTS',

  // --- Energy, Utilities & Nuclear/Power ---
  'XOM', 'CVX', 'COP', 'OXY', 'SLB', 'HAL', 'DVN', 'EQT', 'CCJ', 'NEE', 'VST', 'CEG',
  'DUK', 'SO',        // your own watched utilities — were missing from the universe
  'GEV', 'TLN', 'NRG', // AI-power theme (grid/merchant power) alongside CEG/VST

  // --- Materials ---
  'LIN',             // Linde — the large-cap materials name the list lacked

  // --- Materials, Real Estate, Core Bonds, TIPS, Intl, Factors, Midstream ---
  'VNQ',             // U.S. REITs (SCHH dropped — near-duplicate of VNQ)
  'VNQI',            // international REITs
  'AGG', 'TIP',      // Core aggregate bonds + inflation protection
  'SHY', 'IEF',      // short + intermediate Treasuries — fixes the duration gap
  'LQD', 'MUB', 'BNDX', // IG corporates, munis, international bonds
  'VEA', 'IEMG',     // Developed ex-U.S. + Emerging Markets
  'VSS',             // international small-cap
  'EWJ', 'INDA', 'MCHI', // Japan, India, China single-country
  'SCHD', 'QUAL', 'VBR', // Dividend/quality + small-cap value
  'MTUM', 'USMV',    // momentum + minimum-volatility factors
  'PFF',             // preferreds — income with equity-like behavior
  'DBC', 'USO', 'CPER', 'DBA', // broad commodities, oil, copper, agriculture
  'MLPX',            // Midstream (MLPA dropped — same exposure, MLPX avoids the K-1)

  // =====================================================================
  // --- Expanded Universe (additional picks from fullList) ---
  // =====================================================================

  // --- Tech / Software / Semi (expanded) ---
  'ACN', 'CSCO', 'IBM', 'INTU', 'CDNS', 'SNPS', 'ADSK', 'WDAY', 'EA', 'CTSH',
  'HPQ', 'NTAP', 'AKAM', 'TER', 'SWKS', 'QRVO', 'NXPI', 'ON', 'GFS',
  'ZM', 'DOCU', 'MDB', 'HUBS', 'PAYC', 'TYL', 'VRSK', 'TRMB', 'TWLO', 'SSNC',
  'GDDY', 'PINS', 'SPOT', 'FICO', 'ANSS', 'TTWO', 'MPWR', 'KEYS', 'ZBRA', 'PTC',
  'ENTG', 'GLOB', 'EPAM',

  // --- Financials & Fintech (expanded) ---
  'PNC', 'USB', 'TFC', 'PGR', 'MMC', 'AON', 'ICE', 'MCO', 'AIG', 'MET', 'PRU',
  'TRV', 'ALL', 'AJG', 'CB', 'AFL', 'FIS', 'GPN', 'DFS', 'FITB', 'STT', 'IBKR',
  'TROW', 'NDAQ', 'CBOE', 'MKTX', 'MSCI', 'NTRS', 'RJF', 'LPLA', 'ARES', 'CG',
  'MKL', 'WRB', 'CINF', 'ACGL', 'FNF', 'AMP', 'BEN', 'ALLY', 'SYF', 'HBAN', 'RF',
  'KEY', 'CFG', 'MTB', 'BR', 'FI',

  // --- Healthcare & Biotech (expanded) ---
  'CVS', 'CI', 'HUM', 'ELV', 'CNC', 'HCA', 'MCK', 'COR', 'CAH', 'ZTS', 'BDX',
  'EW', 'IDXX', 'RMD', 'BIIB', 'ILMN', 'BAX', 'HOLX', 'DXCM', 'ALGN', 'PODD',
  'RPRX', 'INCY', 'BMRN', 'NBIX', 'UTHR', 'EXAS', 'MOH', 'DVA', 'HSIC', 'DGX',
  'LH', 'IQV', 'TECH', 'CTLT', 'VTRS', 'OGN', 'XRAY', 'COO', 'WAT', 'MTD', 'A',
  'QGEN',

  // --- Consumer Discretionary & Retail (expanded) ---
  'TJX', 'MAR', 'ORLY', 'AZO', 'ROST', 'YUM', 'DRI', 'DPZ', 'EXPE', 'RCL', 'CCL',
  'NCLH', 'LVS', 'WYNN', 'MGM', 'CZR', 'DKNG', 'GM', 'F', 'RIVN', 'APTV', 'BWA',
  'LKQ', 'ULTA', 'DKS', 'BBY', 'EBAY', 'ETSY', 'W', 'PAG', 'LAD', 'KMX', 'AN',
  'BURL', 'GPS', 'URBN', 'DECK', 'CROX', 'SKX', 'HLT',

  // --- Consumer Staples (expanded) ---
  'MDLZ', 'KDP', 'KHC', 'KMB', 'GIS', 'HSY', 'STZ', 'MNST', 'ADM', 'SYY', 'KR',
  'DG', 'DLTR', 'K', 'CAG', 'CPB', 'SJM', 'TSN', 'HRL', 'MKC', 'CLX', 'CHD', 'EL',

  // --- Communications (expanded) ---
  'CHTR', 'WBD', 'PARA', 'FOXA', 'FOX', 'NWSA', 'NWS', 'SIRI', 'MTCH', 'OMC',
  'IPG', 'NYT',

  // --- Industrials, Aerospace & Transportation (expanded) ---
  'ITW', 'GD', 'WM', 'RSG', 'NSC', 'CSX', 'PH', 'TT', 'CMI', 'PCAR', 'ODFL',
  'TDG', 'JCI', 'MSI', 'CARR', 'OTIS', 'ROK', 'GWW', 'URI', 'FAST', 'CTAS',
  'ADP', 'PAYX', 'LHX', 'HII', 'TXT', 'CACI', 'LDOS', 'SAIC', 'BAH', 'ACM', 'J',
  'AXON', 'HWM', 'HEI', 'TDY', 'AME', 'ROP', 'DOV', 'IR', 'XYL', 'VMC', 'MLM',

  // --- Energy, Utilities & Power (expanded) ---
  'MPC', 'PSX', 'VLO', 'EOG', 'OKE', 'WMB', 'KMI', 'TRGP', 'LNG', 'FANG', 'APA',
  'HES', 'CTRA', 'MRO', 'BKR', 'ENB',
  'AEP', 'SRE', 'EXC', 'XEL', 'ED', 'PEG', 'WEC', 'ES', 'AEE', 'D', 'FE', 'ETR',
  'PPL', 'CMS', 'CNP', 'NI', 'ATO', 'PNW', 'LNT', 'EVRG', 'AES',

  // --- Materials (expanded) ---
  'SHW', 'APD', 'ECL', 'NEM', 'SCCO', 'NUE', 'DOW', 'LYB', 'DD', 'PPG', 'ALB',
  'CE', 'FMC', 'IFF', 'CTVA', 'MOS', 'CF', 'IP', 'PKG', 'BALL', 'AMCR', 'AVY',
  'WRK',

  // --- Real Estate (expanded) ---
  'AMT', 'PLD', 'CCI', 'EQIX', 'PSA', 'O', 'SPG', 'WELL', 'DLR', 'SBAC', 'VICI',
  'AVB', 'EQR', 'ARE', 'EXR', 'INVH', 'VTR', 'SUI', 'MAA', 'ESS', 'WY', 'BXP'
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