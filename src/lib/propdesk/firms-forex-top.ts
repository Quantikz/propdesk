/* Forex firms added Dec 2026 from PropFirmMatch's forex list (top 10 by their
   ranking on Dec 15, 2026; The5ers, E8 Markets and FTMO were already covered).
   Numbers come from each firm's own site where it showed them, otherwise from the
   firm's PropFirmMatch profile, and are written as examples per plan, never as a
   firm-wide rule. The plan card and the firm's terms stay the source of truth.
   Data-only module: type imports only, so it can be read by every other file. */

import type { FaqItem } from "./faq";
import type { FirstPayout, Plan } from "./plans";
import type { Firm } from "./types";
import type { FirmValue } from "./value";

/** When these profiles were last checked against the sources above. */
export const TOP_FOREX_AS_OF = "2026-12-15T12:00:00Z";

export const TOP_FOREX_FIRMS: Record<string, Firm> = {
  aquafunded: {
    id: "aquafunded", name: "AquaFunded", short: "Aqua", color: "#06b6d4",
    supportEmail: "support@aquafunded.com", portal: "https://aquafunded.com",
    models: ["Instant", "1-Step", "2-Step"],
    platforms: ["MT5", "cTrader", "Match-Trader", "TradeLocker"],
    profitSplit: "Up to 90% on standard cards; up to 100% with an add-on",
    payoutCycle: "Bi-weekly reward cycle; on-demand with an add-on or on some Instant models",
    payoutSlaDays: 1, maxAccount: "Up to $400,000",
    drawdown: "Plan-specific. Example: Instant Standard 3% daily / 5% max; Instant Pro 6% max. Read the card for your size",
    consistency: "On many funded models (about 15–50% by model); Flex advertises none",
    news: "Allowed. On funded accounts, profit from trades opened or closed within 5 minutes of high-impact news is capped per cycle",
    ea: "EAs allowed as part of your own strategy. Copying only between your own accounts",
    kyc: "Required before payouts",
    notes: "UAE-based CFD firm. Many sub-models (Standard, Pro, Flex, Elite, Pay Later), so match rules to the exact model you bought.",
  },
  maven: {
    id: "maven", name: "Maven Trading", short: "Maven", color: "#8b5cf6",
    supportEmail: "", portal: "https://maventrading.com",
    models: ["1-Step", "2-Step", "3-Step", "Instant", "Mini", "Buy Now Pay Later"],
    platforms: ["MT5", "Match-Trader"],
    profitSplit: "80% on most programs (70% on Minis); up to 90% with an add-on",
    payoutCycle: "Every 10 business days on Standard, Static and Omo accounts; Minis daily; BNPL on demand",
    payoutSlaDays: 2, maxAccount: "Evaluations up to $100,000; scaling plan above that",
    drawdown: "Program-specific. Standard 1-Step trails (3% daily / 5% max); Standard 2-Step is static (4% daily / 8% max)",
    consistency: "None on Standard 2-Step, 3-Step and Omo; 20% on Instant and 15% on Minis",
    news: "Restricted 2 minutes around listed red-folder events on Standard and Static programs; Instant, Mini and BNPL unrestricted",
    ea: "EAs and trade copiers not permitted. Manual copying of your own trades only",
    kyc: "Required before payouts",
    notes: "UAE-based. Withdrawal caps apply per cycle on several programs. Floating loss over 1% breaches Instant and Mini accounts.",
  },
  tradeifyfx: {
    id: "tradeifyfx", name: "Tradeify FX", short: "Tradeify FX", color: "#22c55e",
    supportEmail: "support@tradeifyfx.co", portal: "https://tradeifyfx.co",
    models: ["1-Step Daily", "2-Step Classic", "2-Step Lite", "Direct (instant)"],
    platforms: ["MT5"],
    profitSplit: "80%; 90% with a checkout add-on; Live Program 90–95%",
    payoutCycle: "Daily on Daily and Lite; bi-weekly on Classic ($100 minimum); on demand on Direct",
    payoutSlaDays: 2, maxAccount: "Up to $300,000",
    drawdown: "End-of-day trailing on evaluations (25K example: $1,000 max, $600 daily); Classic uses static drawdown",
    consistency: "40% on 1-Step Daily funded, 20% on Direct; Classic has none",
    news: "Evaluations can trade news. Funded and Live accounts pause 5 minutes before and after red-folder news",
    ea: "Your own EAs allowed, including copiers between your own Tradeify FX accounts. HFT and latency arbitrage banned",
    kyc: "Required before payouts",
    notes: "Forex arm of the Tradeify futures brand. Not available to US residents. Five payouts qualify you for the Live Program.",
  },
  toponetrader: {
    id: "toponetrader", name: "Top One Trader", short: "Top One", color: "#f97316",
    supportEmail: "support@toponetrader.com", portal: "https://toponetrader.com",
    models: ["1-Step Flash", "2-Step Pro", "Nova", "Instant Funding", "Instant Prime", "Magnum"],
    platforms: ["MT5", "Match-Trader", "TradeLocker"],
    profitSplit: "Up to 90% on most books; up to 100% on 2-Step Pro, Prime and Nova with add-ons",
    payoutCycle: "First payout 14 days after funding, then every 14 days; weekly with an add-on",
    payoutSlaDays: 1, maxAccount: "Up to $1,000,000 (Magnum)",
    drawdown: "Mostly trailing on Flash, Instant and Nova, locking at the start balance. 2-Step Pro $5K: 4% daily / 9% max",
    consistency: "Instant 15%; Prime and Nova use an Equity Stability Score; 2-Step Pro has none",
    news: "Allowed on evaluations. Funded accounts block orders 5 minutes before and after high-impact news",
    ea: "EAs only in the challenge phase of base accounts; no commercial EAs. Stop loss required at entry",
    kyc: "Required before payouts",
    notes: "Equity Shield auto-closes trades at a floating-loss level. Weekend holding needs an add-on on Instant and Prime.",
  },
  cryptofundtrader: {
    id: "cryptofundtrader", name: "Crypto Fund Trader", short: "CFT", color: "#eab308",
    supportEmail: "support@cryptofundtrader.com", portal: "https://cryptofundtrader.com",
    models: ["1-Phase (Classic, Pro, Turbo)", "2-Phase", "Instant", "Break"],
    platforms: ["MT5", "Match-Trader", "Bybit", "CFT Terminal"],
    profitSplit: "80%; 90% with the Bonus Performance add-on",
    payoutCycle: "1-Phase after every 7 traded days; 2-Phase after 15 traded days or 30 calendar days; faster with add-ons",
    payoutSlaDays: 1, maxAccount: "Up to $200,000 per evaluation (headline says $300,000)",
    drawdown: "1-Phase Classic 3% daily / 6% max; 2-Phase 5% daily / 10% max; Break trails from the highest balance",
    consistency: "None on standard books; 40% on Break funded, checked at payout",
    news: "Allowed with no extra restrictions",
    ea: "Trade managers and size tools allowed. Copying only between your own CFT accounts",
    kyc: "Required before payouts",
    notes: "Swiss firm built around crypto, also trades FX CFDs. Profit is capped at $10,000 per day or per trade.",
  },
  blueberryfunded: {
    id: "blueberryfunded", name: "Blueberry Funded", short: "Blueberry", color: "#3b82f6",
    supportEmail: "", portal: "https://blueberryfunded.com",
    models: ["Flex 1-Step", "Classic 1-Step", "Synthetic 1-Step", "Synthetic Instant"],
    platforms: ["MT5", "TradeLocker"],
    profitSplit: "80% (Classic, Synthetic); 85% (Flex)",
    payoutCycle: "Every 14 days; Flex can go weekly or on demand with an add-on",
    payoutSlaDays: 3, maxAccount: "Up to $400,000",
    drawdown: "Static max loss. Flex 1-Step 3% daily / 12% max; Classic 1-Step 4% daily / 6% max",
    consistency: "See the official plan card",
    news: "See the official plan card",
    ea: "See the official plan card",
    kyc: "Required before payouts",
    notes: "Vanuatu-based. PropFirmMatch showed this firm as under review. Its site blocked our check, so read the live rules first.",
  },
  fintokei: {
    id: "fintokei", name: "Fintokei", short: "Fintokei", color: "#ef4444",
    supportEmail: "support@fintokei.com", portal: "https://www.fintokei.com",
    models: ["ProTrader 2-Step", "ProTrader Swing", "ProTrader Scalp", "SwiftTrader 1-Step", "StartTrader"],
    platforms: ["MT5", "MT4", "cTrader", "TradingView"],
    profitSplit: "80% on ProTrader; 90% on SwiftTrader",
    payoutCycle: "Every 14 days after the first trade or last withdrawal",
    payoutSlaDays: 3, maxAccount: "Up to $400,000",
    drawdown: "ProTrader 5% daily / 10% max (equity-based daily on ProTrader, balance-based on Swing). SwiftTrader 2% daily / 3% max",
    consistency: "Max 3% open risk on all books; SwiftTrader caps profit at 3% per day in evaluation",
    news: "No blanket ban, but one-sided bets around news break the fair-trading rules",
    ea: "Your own EAs allowed; commercial EAs, public bots and signal-following banned",
    kyc: "Required before a funded upgrade",
    notes: "Czech firm, part of Purple Trading. Not available to US residents. StartTrader has a small capped payout, then closes.",
  },
};

export const TOP_FOREX_PLANS: Record<string, Plan[]> = {
  aquafunded: [
    { kind: "instant", name: "Instant (Standard / Pro / Flex)", target: "No target", daily: "Standard 3%", max: "Standard 5%, Pro 6%", note: "Consistency differs by Instant model. Flex has a tight floating-loss limit." },
    { kind: "1-step", name: "1-Step (Turbo / Flex)", target: "Plan card", daily: "Plan card", max: "Plan card", note: "Turbo funded has a 50% consistency rule." },
    { kind: "2-step", name: "2-Step (Pro / Elite)", target: "Two phases", daily: "Plan card", max: "Plan card", note: "Pro funded has a 50% consistency rule." },
  ],
  maven: [
    { kind: "1-step", name: "Standard 1-Step", target: "8%", daily: "3%", max: "5% trailing", note: "Trailing max resets after each payout." },
    { kind: "1-step", name: "Static 1-Step", target: "10%", daily: "3%", max: "5% static", note: "First breach cuts the split to 50%; second ends it." },
    { kind: "2-step", name: "Standard 2-Step", target: "8% then 5%", daily: "4%", max: "8% static", note: "No consistency score. 3 profitable days of 0.5%." },
    { kind: "2-step", name: "Omo 2-Step", target: "6% then 8%", daily: "4%", max: "8% static", note: "News allowed; funded news profit is capped." },
    { kind: "instant", name: "Instant / Mini", target: "No target", daily: "2%", max: "3% trailing", note: "1% floating loss breaches. 20% (Instant) or 15% (Mini) consistency." },
  ],
  tradeifyfx: [
    { kind: "1-step", name: "1-Step Daily", target: "Plan card", daily: "Plan card", max: "End-of-day trailing", note: "Daily payouts; 40% consistency when funded." },
    { kind: "2-step", name: "2-Step Classic", target: "Two phases", daily: "Plan card", max: "Static", note: "Bi-weekly payouts, no consistency rule." },
    { kind: "instant", name: "Direct", target: "No evaluation", daily: "Plan card", max: "Plan card", note: "On-demand payouts; 20% consistency." },
  ],
  toponetrader: [
    { kind: "1-step", name: "1-Step Flash", target: "10% ($5K card)", daily: "4%", max: "7% trailing", note: "Trails closing balance, locks at start after 7% gain. 3 profitable days." },
    { kind: "2-step", name: "2-Step Pro", target: "8% then 5%", daily: "4%", max: "9%", note: "No consistency rule. Payout cap per cycle." },
    { kind: "instant", name: "Instant Funding", target: "No target", daily: "3%", max: "6% trailing", note: "15% consistency. Weekend holding is an add-on." },
    { kind: "instant", name: "Instant Prime", target: "No target", daily: "2.5%", max: "5% trailing", note: "Equity Stability Score at payout." },
  ],
  cryptofundtrader: [
    { kind: "1-step", name: "1-Phase Classic", target: "10%", daily: "3%", max: "6%", note: "Pro (12% / 3% / 5%) and Turbo (9% / 3% / 3%) differ." },
    { kind: "2-step", name: "2-Phase", target: "8% then 5%", daily: "5%", max: "10%", note: "Payout after 15 traded days or 30 calendar days." },
    { kind: "instant", name: "Break", target: "Fixed $ target", daily: "Plan card", max: "Trailing from highest balance", note: "40% consistency at payout. On-demand payouts." },
  ],
  blueberryfunded: [
    { kind: "1-step", name: "Flex 1-Step", target: "12%", daily: "3%", max: "12% static", note: "85% split. Payout speed add-ons." },
    { kind: "1-step", name: "Classic 1-Step", target: "10%", daily: "4%", max: "6% static", note: "80% split, 14-day cycle." },
    { kind: "instant", name: "Synthetic Instant", target: "No target", daily: "3%", max: "10% static", note: "Synthetic instruments only." },
  ],
  fintokei: [
    { kind: "2-step", name: "ProTrader", target: "8% then 6%", daily: "5% equity", max: "10%", note: "Swing is balance-based and swap-free; Scalp allows trades from 5 seconds." },
    { kind: "1-step", name: "SwiftTrader", target: "6%", daily: "2%", max: "3%", note: "90% reward. 3% max profit per day in evaluation." },
    { kind: "scale", name: "StartTrader", target: "3%", daily: "2%", max: "8%", note: "Up to $5,000. Two small capped payouts, then it closes." },
  ],
};

export const TOP_FOREX_FIRST: Record<string, FirstPayout> = {
  aquafunded: {
    kyc: "Required before the first reward.",
    minDays: "Plan card; some models list 5 minimum trading days.",
    consistency: "Most funded models have one (15–50%). Flex advertises none.",
    news: "Allowed, but funded news profit inside 5 minutes is capped.",
    request: "After the 14-day cycle ($100 minimum), or on demand with the add-on.",
  },
  maven: {
    kyc: "Required.",
    minDays: "Standard 2-Step: 3 profitable days of 0.5%. Static and Omo: 4.",
    consistency: "None on Standard 2-Step; 20% Instant, 15% Mini.",
    news: "2-minute window on Standard and Static programs.",
    request: "Every 10 business days on most programs. Withdrawal caps apply per cycle.",
  },
  tradeifyfx: {
    kyc: "Required.",
    minDays: "Plan card.",
    consistency: "40% on Daily funded, 20% on Direct, none on Classic.",
    news: "Funded accounts pause 5 minutes either side of red-folder news.",
    request: "Daily on Daily and Lite, bi-weekly on Classic ($100 minimum), on demand on Direct.",
  },
  toponetrader: {
    kyc: "Required.",
    minDays: "Flash needs 3 profitable days. Others: plan card.",
    consistency: "Depends on the book. 2-Step Pro has none.",
    news: "Funded accounts block orders 5 minutes either side of high-impact news.",
    request: "14 days after funding, then every 14 days. Minimum is 2% of the start balance.",
  },
  cryptofundtrader: {
    kyc: "Required.",
    minDays: "1-Phase: 7 traded days per payout. 2-Phase: 15 traded days or 30 calendar days.",
    consistency: "None on standard books; 40% on Break.",
    news: "Allowed.",
    request: "Once the traded-day count is met. Add-ons shorten it.",
  },
  blueberryfunded: {
    kyc: "Required.",
    minDays: "Plan card.",
    consistency: "Plan card.",
    news: "Plan card.",
    request: "Every 14 days; Flex add-ons make it weekly or on demand.",
  },
  fintokei: {
    kyc: "Identity check before the funded upgrade.",
    minDays: "Plan card.",
    consistency: "Max 3% open risk; SwiftTrader caps daily profit in evaluation.",
    news: "No blanket ban; one-sided news bets break the rules.",
    request: "14 days after the first trade or last withdrawal. Minimum 100 USD on ProTrader.",
  },
};

export const TOP_FOREX_FAQ: Record<string, FaqItem[]> = {
  aquafunded: [
    { q: "How does the program work?", a: "Instant, 1-Step and 2-Step models, each with Standard, Pro, Flex or Elite versions. Platforms: MT5, cTrader, Match-Trader, TradeLocker. Sizes run up to $400K." },
    { q: "Drawdown and consistency?", a: "Model-specific. Instant Standard lists 3% daily and 5% max; Instant Pro 6% max. Most funded models carry a consistency rule between 15% and 50%. Read the card you bought." },
    { q: "News and EAs?", a: "News is allowed, but on funded accounts profit from trades opened or closed within 5 minutes of high-impact news is capped. EAs are fine as part of your own strategy." },
    { q: "Payouts?", a: "Bi-weekly cycle with a $100 minimum, or on demand with an add-on. Split up to 90%, 100% with an add-on. KYC first." },
  ],
  maven: [
    { q: "How does the program work?", a: "Standard 1/2/3-Step, Static 1-Step, Omo 2-Step, Instant, Minis and Buy Now Pay Later. Platforms: MT5 and Match-Trader. Evaluations up to $100K." },
    { q: "Drawdown?", a: "Standard 1-Step trails (3% daily, 5% max). Standard 2-Step is static (4% daily, 8% max). Instant and Mini breach at 1% floating loss." },
    { q: "News and EAs?", a: "Listed red-folder events are restricted 2 minutes either side on Standard and Static programs. EAs and trade copiers are not allowed." },
    { q: "Payouts?", a: "Every 10 business days on most programs, with per-cycle withdrawal caps. Split 80%, 90% with an add-on." },
  ],
  tradeifyfx: [
    { q: "How does the program work?", a: "1-Step Daily, 2-Step Classic, 2-Step Lite and Direct (instant). MT5 only. Up to $300K. Not for US residents." },
    { q: "Drawdown?", a: "Evaluations use an end-of-day trailing max (25K: $1,000 max, $600 daily). Classic uses static drawdown." },
    { q: "News and EAs?", a: "Evaluations can trade news. Funded and Live accounts pause 5 minutes around red-folder news. Your own EAs and copiers between your own accounts are fine; HFT and latency arbitrage are banned." },
    { q: "Payouts?", a: "Daily on Daily and Lite, bi-weekly on Classic, on demand on Direct. Split 80%, 90% with an add-on." },
  ],
  toponetrader: [
    { q: "How does the program work?", a: "1-Step Flash, 2-Step Pro, Nova, Instant Funding, Instant Prime and Magnum. Platforms: MT5, Match-Trader, TradeLocker." },
    { q: "Drawdown?", a: "Flash, Instant and Nova trail and lock at the start balance. 2-Step Pro $5K: 4% daily, 9% max. Equity Shield auto-closes trades at a floating-loss level." },
    { q: "News and EAs?", a: "News is fine on evaluations; funded accounts block orders 5 minutes around high-impact news. EAs only in the challenge phase of base accounts. A stop loss is required at entry." },
    { q: "Payouts?", a: "First payout 14 days after funding, then every 14 days, or weekly with an add-on. Minimum 2% of the start balance." },
  ],
  cryptofundtrader: [
    { q: "How does the program work?", a: "1-Phase (Classic, Pro, Turbo), 2-Phase, Instant and Break. Platforms: MT5, Match-Trader, Bybit and its own terminal." },
    { q: "Drawdown?", a: "1-Phase Classic 3% daily, 6% max. 2-Phase 5% daily, 10% max. Break trails from the highest balance." },
    { q: "News and EAs?", a: "News is allowed with no extra restrictions. Trade managers are fine. Copying only between your own CFT accounts." },
    { q: "Payouts?", a: "1-Phase after every 7 traded days; 2-Phase after 15 traded days or 30 calendar days. Split 80%, 90% with an add-on." },
  ],
  blueberryfunded: [
    { q: "How does the program work?", a: "Flex 1-Step, Classic 1-Step and Synthetic programs. PropFirmMatch shows it as under review, so check the live rules first." },
    { q: "Drawdown?", a: "Static max loss. Flex 1-Step 3% daily, 12% max. Classic 1-Step 4% daily, 6% max." },
    { q: "Payouts?", a: "Every 14 days; Flex can go weekly or on demand with an add-on. Split 80–85%." },
  ],
  fintokei: [
    { q: "How does the program work?", a: "ProTrader (2-Step, with Swing and Scalp versions), SwiftTrader (1-Step) and StartTrader. Platforms: MT5, MT4, cTrader, TradingView. Not for US residents." },
    { q: "Drawdown?", a: "ProTrader 5% daily (equity-based) and 10% max. SwiftTrader 2% daily and 3% max. Every book caps open risk at 3%." },
    { q: "News and EAs?", a: "No blanket news ban, but one-sided news bets break the fair-trading rules. Your own EAs are fine; commercial EAs and signal-following are not." },
    { q: "Payouts?", a: "Every 14 days. 80% on ProTrader, 90% on SwiftTrader." },
  ],
};

export const TOP_FOREX_VALUE: Record<string, FirmValue> = {
  aquafunded: { fee: "Priced by model and size on aquafunded.com.", reset: "Only if the live card offers one.", timeToFunded: "Instant skips evaluation. 1-Step one target, 2-Step two.", terms: "https://aquafunded.com" },
  maven: { fee: "From a few dollars (Minis) to a few hundred by size.", reset: "Only if the live card offers one.", timeToFunded: "1, 2 or 3 steps; Instant and Mini skip evaluation.", terms: "https://maventrading.com" },
  tradeifyfx: { fee: "Priced by size; 90% split is a 25% add-on.", reset: "Only if the live card offers one.", timeToFunded: "Daily one step, Classic two, Direct none.", terms: "https://tradeifyfx.co" },
  toponetrader: { fee: "Priced by book and size on toponetrader.com.", reset: "Only if the live card offers one.", timeToFunded: "Flash one step, Pro two, Instant none.", terms: "https://toponetrader.com" },
  cryptofundtrader: { fee: "Priced by phase and size on cryptofundtrader.com.", reset: "Only if the live card offers one.", timeToFunded: "1-Phase one target, 2-Phase two.", terms: "https://cryptofundtrader.com" },
  blueberryfunded: { fee: "Example: Flex 1-Step 100K about $835 before promo (PropFirmMatch).", reset: "Only if the live card offers one.", timeToFunded: "1-Step one target; Synthetic Instant none.", terms: "https://blueberryfunded.com" },
  fintokei: { fee: "From about $34 (StartTrader) by size.", reset: "Only if the live card offers one.", timeToFunded: "ProTrader two steps, SwiftTrader one.", terms: "https://www.fintokei.com" },
};

export const TOP_FOREX_PFM: Record<string, string> = {
  aquafunded: "https://propfirmmatch.com/prop-firms/aquafunded/payouts",
  maven: "https://propfirmmatch.com/prop-firms/maven-trading/payouts",
  tradeifyfx: "https://propfirmmatch.com/payouts",
  toponetrader: "https://propfirmmatch.com/prop-firms/top-one-trader/payouts",
  cryptofundtrader: "https://propfirmmatch.com/prop-firms/crypto-fund-trader/payouts",
  blueberryfunded: "https://propfirmmatch.com/prop-firms/blueberry-funded/payouts",
  fintokei: "https://propfirmmatch.com/prop-firms/fintokei/payouts",
};

export const TOP_FOREX_HELP_HOSTS: Record<string, string[]> = {
  aquafunded: ["aquafunded.com", "www.aquafunded.com"],
  maven: ["maventrading.com", "www.maventrading.com"],
  tradeifyfx: ["tradeifyfx.co", "www.tradeifyfx.co"],
  toponetrader: ["toponetrader.com", "www.toponetrader.com"],
  cryptofundtrader: ["cryptofundtrader.com", "www.cryptofundtrader.com"],
  blueberryfunded: ["blueberryfunded.com", "www.blueberryfunded.com"],
  fintokei: ["support.fintokei.com", "www.fintokei.com"],
};
