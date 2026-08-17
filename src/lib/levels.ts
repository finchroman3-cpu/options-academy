export type Lesson = {
  id: string;
  title: string;
  analogy: string;
  body: string;
  terms: string[];
  sim: "deposit" | "types" | "premium" | "expiration" | "strike" | "value" | "extrinsic" | "moneyness" | "payoff" | "breakeven" | "max" | "risk" | "theta" | "thetaCurve" | "shortDated" | "iv" | "ivCrush" | "vega" | "leaps" | "deepItm" | "leapsStock" | "fail" | "choose" | "coveredCall" | "cspComparison" | "wheelSim" | "stockPicker" | "srLines" | "maCrossover" | "patternMatch" | "rsiPanel" | "vixSlider" | "decisionTree";
};

export type Level = {
  id: number;
  title: string;
  subtitle: string;
  quizId: string;
  lessons: Lesson[];
};

export const levels: Level[] = [
  {
    id: 1,
    title: "First Step",
    subtitle: "Options, calls, puts, premiums, and deadlines.",
    quizId: "level-1",
    lessons: [
      { id: "1-1", title: "What is an Option?", analogy: "Reserving an apartment by paying a deposit.", body: "An option is a contract linked to an underlying stock or ETF. You pay for a choice today, then decide later whether that choice is worth using.", terms: ["option", "underlying", "contract"], sim: "deposit" },
      { id: "1-2", title: "Two Types", analogy: "A call is a buy reservation; a put is downside insurance.", body: "A call gives the right to buy. A put gives the right to sell. Long means you own the option; short means you sold it and accepted obligations.", terms: ["call", "put", "long", "short"], sim: "types" },
      { id: "1-3", title: "The Price", analogy: "Like an insurance premium, the price depends on coverage and uncertainty.", body: "Premium is quoted per share, while each contract usually controls 100 shares. Bid, ask, and spread determine realistic entry and exit prices.", terms: ["premium", "bid", "ask", "spread"], sim: "premium" },
      { id: "1-4", title: "The Deadline", analogy: "A lease option expires when the deadline passes.", body: "Every option has expiration. DTE tells you how many days remain, and less time usually means less room for a thesis to work.", terms: ["expiration", "dte"], sim: "expiration" },
    ],
  },
  {
    id: 2,
    title: "Price and Time",
    subtitle: "Strike, intrinsic value, extrinsic value, and moneyness.",
    quizId: "level-2",
    lessons: [
      { id: "2-1", title: "Strike Price", analogy: "A locked-in mortgage rate.", body: "The strike is the agreed transaction price. Compare it with the stock price to classify calls and puts as ITM, ATM, or OTM.", terms: ["strike", "atm", "itm", "otm"], sim: "strike" },
      { id: "2-2", title: "Intrinsic Value", analogy: "The cash value already inside the contract.", body: "Intrinsic value is what the option would be worth if exercised immediately. Calls use stock minus strike; puts use strike minus stock.", terms: ["intrinsic-value", "moneyness"], sim: "value" },
      { id: "2-3", title: "Extrinsic Value", analogy: "The extra paid for time and uncertainty.", body: "Extrinsic value is premium beyond intrinsic value. It can disappear even when the stock does not move.", terms: ["extrinsic-value", "time-value"], sim: "extrinsic" },
      { id: "2-4", title: "Moneyness Quiz", analogy: "Slide the strike and watch the label change.", body: "Moneyness is dynamic because stock and strike are compared live. A call can become ITM after a rally or OTM after a drop.", terms: ["moneyness", "strike", "itm", "atm", "otm"], sim: "moneyness" },
    ],
  },
  {
    id: 3,
    title: "Profit and Risk",
    subtitle: "Payoff diagrams, breakevens, and risk limits.",
    quizId: "level-3",
    lessons: [
      { id: "3-1", title: "Payoff Diagram", analogy: "A map of endings at expiration.", body: "Payoff diagrams show profit and loss across possible stock prices, making risk visible before trade entry.", terms: ["payoff"], sim: "payoff" },
      { id: "3-2", title: "Breakeven", analogy: "The price where the ticket pays for itself.", body: "For a long call, breakeven is strike plus premium. For a long put, it is strike minus premium.", terms: ["breakeven"], sim: "breakeven" },
      { id: "3-3", title: "Max Profit and Max Loss", analogy: "The ceiling and floor of a trade.", body: "Long calls have capped loss and uncapped upside. Long puts have capped loss and large, but bounded, upside as stock approaches zero.", terms: ["max-profit", "max-loss"], sim: "max" },
      { id: "3-4", title: "The Risk Curve", analogy: "Compare paths before choosing a vehicle.", body: "Stock, calls, and puts respond differently to the same stock movement. The curve helps match structure to thesis.", terms: ["risk-curve", "payoff"], sim: "risk" },
    ],
  },
  {
    id: 4,
    title: "Time Works Against You",
    subtitle: "Theta, decay, and the trap of short-dated options.",
    quizId: "level-4",
    lessons: [
      { id: "4-1", title: "Theta", analogy: "Rent charged by the calendar.", body: "Theta estimates daily option decay. If nothing else changes, long options usually lose value as days pass.", terms: ["theta"], sim: "theta" },
      { id: "4-2", title: "Time Decay Acceleration", analogy: "The final pages burn faster.", body: "Theta tends to accelerate near expiration, especially for ATM options.", terms: ["theta", "decay"], sim: "thetaCurve" },
      { id: "4-3", title: "Why Short-Dated Options Lose", analogy: "A ticket expiring before the trip starts.", body: "Short-dated options need movement quickly. Flat stock action can erase the premium.", terms: ["short-dated", "decay"], sim: "shortDated" },
    ],
  },
  {
    id: 5,
    title: "Volatility",
    subtitle: "IV, IV crush, and vega.",
    quizId: "level-5",
    lessons: [
      { id: "5-1", title: "Implied Volatility (IV)", analogy: "Insurance prices spike before hurricane season.", body: "IV is market-priced uncertainty. Higher IV usually makes both calls and puts more expensive.", terms: ["iv"], sim: "iv" },
      { id: "5-2", title: "IV Crush", analogy: "Insurance gets cheaper after the storm passes.", body: "After earnings or major events, IV can fall sharply. Option buyers can lose even when direction is right.", terms: ["iv-crush", "iv"], sim: "ivCrush" },
      { id: "5-3", title: "Vega", analogy: "Sensitivity to market anxiety.", body: "Vega estimates how much option price changes when IV moves one percentage point.", terms: ["vega", "iv"], sim: "vega" },
    ],
  },
  {
    id: 6,
    title: "LEAPS - The Safe Start",
    subtitle: "Long-dated, deep ITM options as a stock substitute.",
    quizId: "level-6",
    lessons: [
      { id: "6-1", title: "What are LEAPS?", analogy: "A year-long lease instead of month-to-month.", body: "LEAPS are long-term options with roughly 365+ DTE. More time gives a thesis room, but the contract can still expire worthless.", terms: ["leaps", "dte"], sim: "leaps" },
      { id: "6-2", title: "Why Deep ITM is Safer", analogy: "More ownership-like, less lottery-like.", body: "Deep ITM LEAPS have more intrinsic value, less extrinsic value, higher delta, and often lower daily theta relative to exposure.", terms: ["deep-itm", "delta", "intrinsic-value", "extrinsic-value", "theta"], sim: "deepItm" },
      { id: "6-3", title: "LEAPS vs 100 Shares", analogy: "Control similar exposure with less cash at risk.", body: "A deep ITM LEAPS can use less capital than 100 shares while capping maximum loss at premium paid.", terms: ["capital-efficiency", "max-loss", "leaps"], sim: "leapsStock" },
      { id: "6-4", title: "When LEAPS Fail", analogy: "A long lease still has costs and deadlines.", body: "LEAPS can fail from flat stocks, IV crush, wide spreads, missed dividends, and expiration risk.", terms: ["iv-crush", "dividend", "spread", "liquidity", "expiration"], sim: "fail" },
      { id: "6-5", title: "Choose Your LEAPS", analogy: "Pick the contract with the strongest safety profile.", body: "Favor high delta, low extrinsic ratio, enough open interest, and manageable capital at risk.", terms: ["delta", "open-interest", "volume", "capital-efficiency"], sim: "choose" },
    ],
  },
  {
    id: 7,
    title: "Covered Call",
    subtitle: "Income from stocks you own.",
    quizId: "level-7",
    lessons: [
      { id: "7-1", title: "What is a Covered Call?", analogy: "Renting out your apartment while you still own it.", body: "A covered call means you own 100 shares and sell 1 call against those shares. You collect premium now. If the stock stays below the strike, you keep the premium and the shares. If the stock finishes above the strike, you sell the shares at the strike and still keep the premium.", terms: ["covered-call", "assignment", "call-away"], sim: "coveredCall" },
      { id: "7-2", title: "How Much Can You Earn?", analogy: "Rent collected on an asset you already own.", body: "With AAPL at $195, selling the $200 call for $3.50 collects $350. Monthly yield compares the premium to the stock value. If assigned, total profit equals strike minus current price, times 100, plus the premium.", terms: ["covered-call", "premium", "assignment"], sim: "coveredCall" },
      { id: "7-3", title: "Choosing the Strike", analogy: "Choosing how much upside you are willing to rent out.", body: "Out-of-the-money calls pay less premium but leave more upside and usually have lower assignment odds. At-the-money calls pay more premium but are more likely to be assigned. The strike choice is a tradeoff between income now and upside later.", terms: ["otm", "atm", "covered-call", "call-away"], sim: "coveredCall" },
      { id: "7-4", title: "Risks of Covered Call", analogy: "Rent helps, but it does not insure the building.", body: "Covered calls cap upside because a big rally can force you to sell at the strike. Downside is still mostly stock downside because the shares can fall far more than the premium received. Early assignment and dividend timing can also matter, especially near an ex-dividend date.", terms: ["covered-call", "assignment", "dividend"], sim: "coveredCall" },
    ],
  },
  {
    id: 8,
    title: "Cash-Secured Put",
    subtitle: "Buy stocks at a discount.",
    quizId: "level-8",
    lessons: [
      { id: "8-1", title: "What is a CSP?", analogy: "Putting down a deposit to hold a car at a set price.", body: "A cash-secured put means you sell a put and keep enough cash ready to buy 100 shares if assigned. You collect premium now. If the stock stays above the strike, you keep the premium and buy nothing. If the stock falls below the strike, shares are put to you at the strike, reduced economically by the premium received.", terms: ["cash-secured-put", "assignment", "put-to-me"], sim: "cspComparison" },
      { id: "8-2", title: "CSP vs Limit Order", analogy: "Getting paid while you wait for your buy price.", body: "A limit order at $190 waits for the market and pays no income. A cash-secured put at $190 can collect premium now and still buy shares if assigned. If you already want the stock and have the cash, the premium improves the effective entry versus a plain limit order.", terms: ["cash-secured-put", "effective-cost", "premium"], sim: "cspComparison" },
      { id: "8-3", title: "How Much Premium?", analogy: "The closer your offer is to danger, the more the market pays.", body: "With AAPL at $195, selling the $190 put for $2.50 collects $250. If assigned, the effective buy price is $187.50. Higher or in-the-money put strikes pay more but carry higher assignment probability.", terms: ["cash-secured-put", "effective-cost", "itm"], sim: "cspComparison" },
      { id: "8-4", title: "Risks of CSP", analogy: "You may get the car, but the market price can drop after your deposit.", body: "If the stock crashes, you may buy at the strike while the market is far below it. Cash-secured means the cash is reserved, not that the trade cannot lose. The main costs are assignment risk, downside after assignment, and cash tied up while waiting.", terms: ["cash-secured-put", "put-to-me", "assignment"], sim: "cspComparison" },
    ],
  },
  {
    id: 9,
    title: "The Wheel",
    subtitle: "A repeatable income engine.",
    quizId: "level-9",
    lessons: [
      { id: "9-1", title: "The Wheel Cycle", analogy: "A repeating route from cash to shares and back to cash.", body: "The Wheel starts by selling a cash-secured put. If assigned, you own shares. Then you sell a covered call against those shares. If called away, the shares are sold and cash is free again. Then the cycle can repeat.", terms: ["the-wheel", "cycle", "rinse-repeat"], sim: "wheelSim" },
      { id: "9-2", title: "Full Simulation", analogy: "Walk the route month by month.", body: "A Wheel sequence can collect premium from both sides. Month 1 sells a CSP, assignment creates shares, Month 2 sells a covered call, and a call-away returns the account to cash. Tracking effective cost keeps the real profit clear.", terms: ["the-wheel", "cash-secured-put", "covered-call", "effective-cost"], sim: "wheelSim" },
      { id: "9-3", title: "Choosing Stocks for The Wheel", analogy: "Choose a route you can drive repeatedly.", body: "The Wheel works best on liquid stocks you are happy to own, with moderate implied volatility, reasonable share price, and active options. Avoid names that are too volatile, too illiquid, or dependent on binary events.", terms: ["the-wheel", "liquidity", "iv", "income-strategy"], sim: "stockPicker" },
    ],
  },
  {
    id: 10,
    title: "Reading the Trend",
    subtitle: "Technical analysis for choosing stocks before opening option trades.",
    quizId: "level-10",
    lessons: [
      { id: "10-1", title: "Support & Resistance", analogy: "Support is the floor. Resistance is the ceiling. A breakout can turn the old ceiling into a new floor.", body: "Price often reacts around zones where buyers or sellers repeatedly show up. Support is where buying tends to appear, while resistance is where selling tends to appear. When price breaks above resistance with conviction, that old ceiling can become new support on a pullback.", terms: ["support", "resistance", "breakout", "pullback"], sim: "srLines" },
      { id: "10-2", title: "Moving Averages - Trend Direction", analogy: "Moving averages smooth the road so the larger direction is easier to see.", body: "A stock trading above its 200-day moving average is often treated as bullish. A stock below its 200-day moving average is often treated as bearish. When the 50-day moving average crosses above the 200-day, traders call it a Golden Cross. When it crosses below, they call it a Death Cross.", terms: ["moving-average", "golden-cross", "death-cross", "bullish", "bearish"], sim: "maCrossover" },
      { id: "10-3", title: "Higher Highs & Lower Lows", analogy: "A staircase shows direction better than one step.", body: "In a bullish trend, each peak is higher than the last and each dip holds higher than the last. In a bearish trend, each peak is lower and each trough breaks lower. When highs and lows keep landing near the same zones, price is moving sideways in a range.", terms: ["higher-high", "lower-low", "trend", "sideways", "range"], sim: "patternMatch" },
      { id: "10-4", title: "Volume & RSI Momentum", analogy: "Volume is the crowd noise, and RSI is the speedometer.", body: "Volume helps confirm whether a breakout has real participation. High volume makes a breakout more credible, while low volume raises fakeout risk. RSI measures momentum on a 0 to 100 scale: above 70 is overbought, below 30 is oversold, and 40 to 60 is neutral.", terms: ["volume", "rsi", "overbought", "oversold", "momentum", "fakeout"], sim: "rsiPanel" },
      { id: "10-5", title: "VIX - The Fear Gauge", analogy: "VIX is the market's fear thermometer.", body: "VIX reflects expected market volatility. When VIX is below 15, markets are calm and options are often cheaper, which can favor buying long-dated options such as LEAPS. When VIX is above 30, markets are fearful and options are expensive, which can favor selling premium with cash-secured puts or covered calls.", terms: ["vix", "fear-gauge", "risk-on", "risk-off"], sim: "vixSlider" },
      { id: "10-6", title: "Putting It All Together", analogy: "A strong setup appears when multiple signals agree.", body: "Technical analysis is strongest when signals line up. For AAPL at $195, price is above its 200-day moving average at $180, the last three months show higher highs, RSI is 55, VIX is 14, support is $180, and resistance is $210. The goal is to combine trend, volatility, and momentum before choosing an options strategy.", terms: ["confluence", "setup", "confirmation"], sim: "decisionTree" },
    ],
  },
];

export const quizzes = {
  "level-1": [
    ["What does a standard option contract usually control?", "100 shares", ["1 share", "10 shares", "100 shares", "1,000 shares"], "Most listed equity options use a 100-share multiplier."],
    ["A call gives the right to...", "Buy shares", ["Buy shares", "Sell shares", "Receive dividends", "Avoid expiration"], "Calls are rights to buy at the strike."],
    ["The ask is best described as...", "The seller's price", ["The seller's price", "The expiration date", "The strike", "The dividend"], "The ask is the lowest current sell offer."],
    ["DTE means...", "Days to expiration", ["Delta to earnings", "Days to expiration", "Deep trading edge", "Daily theta estimate"], "DTE is the countdown to expiration."],
    ["The premium is quoted...", "Per share", ["Per account", "Per share", "Only as total contract cost", "Only after exercise"], "Multiply by 100 for most contract totals."],
  ],
  "level-2": [
    ["A call with stock at 195 and strike 180 is...", "ITM", ["OTM", "ATM", "ITM", "Expired"], "It has intrinsic value of 15."],
    ["A put's intrinsic value is...", "Max(strike - stock, 0)", ["Stock + strike", "Max(stock - strike, 0)", "Max(strike - stock, 0)", "Premium - theta"], "Puts gain intrinsic value below strike."],
    ["Extrinsic value is...", "Premium minus intrinsic value", ["Premium minus intrinsic value", "Strike minus bid", "Delta times stock", "Open interest"], "The rest of the price is time and uncertainty."],
    ["ATM means...", "Strike near stock price", ["Strike near stock price", "Very profitable", "Expired", "No bid"], "ATM is about location, not guaranteed profit."],
    ["Time value generally falls as...", "Expiration gets closer", ["Expiration gets closer", "Open interest rises", "The ticker changes", "The stock splits"], "Less time means fewer remaining chances."],
  ],
  "level-3": [
    ["Long call breakeven equals...", "Strike + premium", ["Strike - premium", "Strike + premium", "Premium / delta", "Bid + ask"], "The stock must cover strike and paid premium."],
    ["Long option max loss is usually...", "Premium paid", ["Unlimited", "Premium paid", "Strike price", "Open interest"], "Buyers can lose the premium."],
    ["A payoff diagram shows...", "P&L across prices", ["News events", "P&L across prices", "Only volume", "Only dividends"], "It maps outcomes."],
    ["Long puts benefit most when stock...", "Falls", ["Falls", "Stays flat", "Pays dividends", "Halts"], "Puts gain as price drops below strike."],
    ["Owning stock has downside to...", "Zero", ["The premium", "Zero", "The ask", "One day"], "Shares can theoretically lose all value."],
  ],
  "level-4": [
    ["Theta is usually painful for...", "Long options", ["Long options", "Cash", "Expired contracts", "Stock dividends"], "Long options pay for time that decays."],
    ["Theta often accelerates near...", "Expiration", ["IPO", "Expiration", "Weekend only", "Market open only"], "Short time can decay quickly."],
    ["Flat stock can hurt a 30-day call because...", "Time value decays", ["Delta becomes 100", "Time value decays", "Strike disappears", "Volume becomes zero"], "No movement leaves theta to work."],
    ["Theta is commonly displayed as...", "Price change per day", ["Price change per day", "Shares controlled", "Total taxes", "Dividend yield"], "It estimates daily decay."],
    ["More DTE generally means...", "More time for the thesis", ["No risk", "More time for the thesis", "Guaranteed profit", "No spread"], "More time helps but does not remove risk."],
  ],
  "level-5": [
    ["High IV usually makes options...", "More expensive", ["More expensive", "Free", "Always safer", "Expire later"], "Uncertainty has a price."],
    ["IV crush often occurs after...", "Earnings", ["Ticker change", "Earnings", "Share purchase", "Weekend only"], "Event uncertainty leaves the price."],
    ["Vega measures sensitivity to...", "IV changes", ["Stock splits", "IV changes", "Days passing", "Exercise fees"], "Vega is volatility sensitivity."],
    ["A buyer can lose after a correct direction if...", "IV drops enough", ["IV drops enough", "The strike remains visible", "Volume rises", "The contract is long"], "IV crush can offset directional gains."],
    ["IV is...", "Implied by option prices", ["Guaranteed movement", "Implied by option prices", "A dividend", "A broker fee"], "It is market-priced expectation."],
  ],
  "level-6": [
    ["LEAPS generally have...", "365+ DTE", ["1 DTE", "7 DTE", "365+ DTE", "No expiration"], "They are long-dated, not timeless."],
    ["Deep ITM calls usually have delta...", "Closer to 1.0", ["Closer to 0", "Closer to 1.0", "Always negative", "Undefined"], "They track stock more closely."],
    ["LEAPS max loss is...", "Premium paid", ["Full share value", "Premium paid", "Unlimited for buyers", "Only theta"], "A long call buyer's loss is capped at premium."],
    ["A LEAPS holder usually misses...", "Dividends", ["Dividends", "Price movement", "Expiration", "Spreads"], "Calls are not shares."],
    ["A safer LEAPS candidate often has...", "High delta and low extrinsic ratio", ["Low delta and high extrinsic", "High delta and low extrinsic ratio", "No open interest", "One week DTE"], "It behaves more like stock with less time premium."],
    ["Capital efficiency means...", "Less cash controls exposure", ["Less cash controls exposure", "Zero risk", "No spread", "No tax"], "Efficiency is not the same as no risk."],
    ["Wide bid/ask spreads hurt because...", "Entry and exit are more expensive", ["They guarantee fills", "Entry and exit are more expensive", "They remove theta", "They add dividends"], "Liquidity matters."],
  ],
  "level-7": [
    ["A covered call requires you to...", "Own 100 shares and sell 1 call", ["Buy 1 call with no shares", "Own 100 shares and sell 1 call", "Sell 100 calls", "Own cash only"], "The shares cover the short call obligation."],
    ["If stock stays below strike at expiration, you...", "Keep premium and shares", ["Lose the shares", "Keep premium and shares", "Must buy 100 shares", "Pay back the premium"], "The call expires out of the money."],
    ["If stock is above strike at expiration, you...", "Sell shares at strike, keep premium", ["Buy shares at strike", "Sell shares at strike, keep premium", "Lose premium only", "Keep unlimited upside"], "Assignment means your shares can be called away."],
    ["Selling a call at strike $200 when stock is $195 is...", "OTM covered call", ["ITM covered call", "ATM put", "OTM covered call", "Cash-secured put"], "The call strike is above the current stock price."],
    ["Higher strike calls have...", "Lower premium, lower assignment probability", ["Higher premium, higher assignment probability", "Lower premium, lower assignment probability", "No risk", "Unlimited premium"], "Farther OTM calls usually pay less but leave more room."],
    ["Covered call downside is...", "Limited only by stock falling to zero (premium softens)", ["Zero because the call protects you", "Unlimited like a naked call", "Limited only by stock falling to zero (premium softens)", "Only the call premium"], "The short call income helps, but you still own the stock."],
    ["Covered calls are best for...", "Slightly bullish or neutral outlook", ["Extremely bullish outlook", "Slightly bullish or neutral outlook", "Expecting bankruptcy", "No shares owned"], "The strategy trades some upside for income."],
  ],
  "level-8": [
    ["A cash-secured put requires...", "Cash to buy 100 shares if assigned", ["100 shares already owned", "Cash to buy 100 shares if assigned", "No cash or shares", "A long call"], "Cash-secured means the purchase cash is reserved."],
    ["If stock stays above strike, you...", "Keep premium, buy nothing", ["Keep premium, buy nothing", "Must buy shares", "Sell shares at strike", "Lose the full cash reserve"], "The put expires out of the money."],
    ["If assigned, your effective cost is...", "Strike minus premium", ["Strike plus premium", "Strike minus premium", "Stock price plus strike", "Premium only"], "Premium received lowers the economic entry."],
    ["CSP is better than a limit order because...", "You collect premium either way", ["You collect premium either way", "It removes downside risk", "It requires no cash", "It guarantees no assignment"], "A CSP pays you while you wait."],
    ["Deeper ITM puts have...", "Higher premium, higher assignment probability", ["Lower premium, lower assignment probability", "Higher premium, higher assignment probability", "No obligation", "No breakeven"], "More intrinsic value and assignment risk increase the premium."],
    ["CSP risk is...", "Buying stock above market price if it crashes", ["Unlimited upside cap", "Buying stock above market price if it crashes", "Missing dividends only", "Being unable to receive premium"], "A sharp drop can leave assigned shares underwater."],
    ["CSP is best for...", "Stocks you want to own at a lower price", ["Stocks you refuse to own", "Stocks you want to own at a lower price", "Bankrupt companies only", "Indexes with no options"], "Assignment should be acceptable before entry."],
  ],
  "level-9": [
    ["The Wheel starts with...", "Selling a cash-secured put", ["Buying a long call", "Selling a cash-secured put", "Shorting shares", "Buying a straddle"], "The first income step is selling a CSP."],
    ["After CSP assignment, the next step is...", "Sell a covered call", ["Sell a covered call", "Buy another put immediately", "Close the account", "Sell uncovered calls"], "Assignment leaves you with shares that can cover a call."],
    ["The Wheel generates income from...", "Both CSP and CC premiums", ["Dividends only", "Both CSP and CC premiums", "Only stock splits", "Margin interest"], "Premium is collected on both put and call phases."],
    ["If called away from CC, you...", "Go back to selling CSP", ["Go back to selling CSP", "Must keep selling calls", "Own double shares", "Lose all premium"], "Cash is free, so the cycle can restart."],
    ["The Wheel works best on...", "Stocks you're happy to own long-term", ["Stocks you're happy to own long-term", "Stocks you never want", "Only penny stocks", "Only biotech events"], "The main risk is becoming a shareholder."],
    ["Best Wheel stock has...", "High liquidity, moderate IV, reasonable price", ["No options volume", "High liquidity, moderate IV, reasonable price", "Extreme IV only", "The highest price possible"], "Tradability, premium, and affordability all matter."],
    ["The Wheel's main risk is...", "Stock crashes while you hold shares between CSP and CC", ["No risk after assignment", "Stock crashes while you hold shares between CSP and CC", "Premium arrives too early", "Calls cannot be assigned"], "Premium does not eliminate stock downside."],
  ],
  "level-10": [
    ["Support acts like a...", "Floor for the price", ["Floor for the price", "Ceiling for the price", "Dividend payment", "Broker fee"], "Support is a level where buying tends to appear."],
    ["When price breaks resistance, resistance becomes...", "New support", ["New support", "New expiration", "New premium", "New dividend"], "A breakout can turn the old ceiling into a new floor."],
    ["Price above the 200-day moving average suggests...", "Bullish trend", ["Bearish trend", "Bullish trend", "No volume", "Guaranteed profit"], "Many traders treat price above the 200-day MA as a bullish trend filter."],
    ["Golden Cross is when...", "50-day MA crosses above 200-day MA", ["50-day MA crosses above 200-day MA", "50-day MA crosses below 200-day MA", "RSI crosses below 30", "VIX crosses above 30"], "The faster average crossing above the slower average is a bullish signal."],
    ["Higher highs plus higher lows equals...", "Bullish trend", ["Bearish trend", "Bullish trend", "Sideways range", "IV crush"], "Higher peaks and higher dips show buyers stepping up."],
    ["RSI above 70 means...", "Overbought, may pull back", ["Oversold, may bounce", "Overbought, may pull back", "Options are cheap", "VIX is low"], "RSI above 70 can signal stretched upside momentum."],
    ["High volume on a breakout means...", "Real breakout, more likely to hold", ["Fakeout guaranteed", "Real breakout, more likely to hold", "Death Cross", "Low VIX"], "High participation makes the move more credible."],
    ["VIX below 15 means...", "Calm market, options are cheaper", ["Panic market, options expensive", "Calm market, options are cheaper", "RSI overbought", "Support broke"], "Low VIX usually means lower implied volatility."],
    ["VIX above 30 is best for...", "Selling options (CSP/CC), premiums are fat", ["Buying short-dated calls only", "Selling options (CSP/CC), premiums are fat", "Ignoring risk", "Exercising every option"], "High fear often inflates option premiums for sellers."],
    ["Best strategy for bullish trend plus low VIX plus neutral RSI is...", "LEAPS Call Deep ITM", ["LEAPS Call Deep ITM", "Death Cross put chase", "Sell naked calls", "Ignore the setup"], "Cheap options, uptrend, and neutral RSI create a cleaner LEAPS call setup."],
  ],
} as const;
