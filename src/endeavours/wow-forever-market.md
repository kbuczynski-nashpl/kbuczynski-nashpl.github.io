## Overview

My addon saves auction house scans, my own auctions and every change in my gold to the game's saved-data file. WoW Forever Market imports that file every 5 minutes and turns it into a market browser, an auction desk and gold statistics. The game only keeps the latest prices, so the price history exists nowhere else.

## Features

- **Overview**: gold held with a 30-day trend, today and the last 7 days compared with the period before, a weekly goal, a 30-day chart, the latest sales and dungeon runs, and my best sellers.
- **Prices**: a market browser with filters that show how many items each one matches, sortable columns, where each price sits in this week's range, and a detail pane per item.
- **Auction desk**: what's on sale, what sold or expired, earnings after the 5% cut, sell-through, median time to sell, a weekday-by-hour grid of when things sell, and CSV export.
- **Gold**: made, spent and net per hour played, by source and by zone, dungeon runs with their loot priced at auction value, and daily money-flow charts.
- **Professions**: costs every recipe at current prices, choosing for each reagent whether to buy it, get it from a vendor or craft it, and gives each recipe a verdict such as good, thin or loss.
- Keyboard shortcuts (Ctrl+K to find an item, g and a letter to change page), pages that refresh themselves when new data lands, and opt-in browser notifications for watched prices and new sales.

## How it's built

- Laravel 13 with Inertia, Vue 3, Tailwind 4 and Chart.js, running on Laravel Sail with PostgreSQL and Redis.
- An importer that parses the addon's Lua data file, skips events it has already seen, and works out which auctions are really still listed.
- WoW Forever and retail are kept fully apart: each game has its own database schema, and one switch decides which one every query uses.
- Item names and icons come from Wowhead's tooltip data, and recipes from Wowhead's Classic spell lists, fetched slowly so Wowhead doesn't refuse the requests.
- Tests for the importer and its parser, auction and gold statistics, professions, and keeping the two games apart.
