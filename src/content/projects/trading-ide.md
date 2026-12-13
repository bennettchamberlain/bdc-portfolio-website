---
title: Trading IDE
description: A new trading workspace built on nearly five years of building trading algorithms. Charts, replay, backtests, and paper trading on one Rust engine that runs natively or in the browser.
status: building
image: /images/projects/trading-ide.png
links: [{"label": "trading.arbiterpm.com", "href": "https://trading.arbiterpm.com"}]
---

Before most of what is on this site, there were charts. I spent nearly five years building trading algorithms and trading CFDs, FX, and commodities, which is a long time to watch a candle close and wonder if your backtest was lying to you.

## Where it started

At Virginia Tech I was part of [COINS](https://coins.aaec.vt.edu/about.html), short for Commodity Investing by Students. It's a student-managed group that trades part of the university endowment in commodity markets, and it invests over $1,300,000 of it. Real money has a way of making a spreadsheet feel less theoretical.

The Trading IDE is a new project, and it's where that stretch of trading ended up as software.

## What it does

It's a workspace for futures. You load history, replay it bar by bar, run a strategy against it, and paper trade the same strategy on simulated fills. The sample data in the repo is MES, the Micro E-mini S&P 500 future, because starting small is a reasonable habit in futures.

The engine is custom Rust, compiled both natively and to [WebAssembly](https://webassembly.org/) (a binary format browsers can run at close to native speed). The browser handles replay, manual sim, and backtests of about a year of 1-minute bars. The native side takes the heavier jobs, like multi-year or tick-level runs. Charts use TradingView's open-source lightweight-charts, and history sits in Parquet files.

Strategies can be written in Python or in Rhai, a small scripting language you can edit right in the browser. There's an options panel too, priced with Black-76, the futures version of Black-Scholes.

## The rules come first

Prop firms (companies that fund traders who pass an evaluation) have rules that end an account fast: a daily loss limit, a trailing drawdown, a cap on contracts. The backtester checks those rules and reports every breach, so a strategy that looks great until day three gets caught early.

The backtest demo loses a little money. I'd rather show that than a curve that only goes up.

## What's left

No live orders go out. The demo runs on free sample data, and a browser-only build is up at [trading.arbiterpm.com](https://trading.arbiterpm.com). Live trading through a prop firm is still ahead, with a hard kill switch planned before any real order.
