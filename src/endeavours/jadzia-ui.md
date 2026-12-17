## Overview

JadziaUI bundles about twenty quality-of-life features for World of Warcraft Retail into one addon. Every feature is a module you can switch on or off without a reload, style from its own settings card, and drag into place in edit mode.

## Features

### In combat

- **Spell history**: a strip of the spells you just cast; failed and interrupted casts get a red mark.
- **GCD tracker and pulse bar**: a ring around the cursor, or a fixed bar, that fills during the global cooldown.
- **Range indicator**: the distance to your target as a range, such as 25–30 yds. The game gives addons no exact distance, so it works it out by testing your own abilities against the target.
- **Movement tracker**: which of your escape abilities are ready, with their charges.
- **Crosshair**, and an alert when you enter combat with no target, with optional text-to-speech.

### Trackers

- **Gold tracker**: earned and spent per play-day and all time, booked by source (loot, quests, vendor, repairs, auction house, mail, trade, travel), with a 7, 14 or 30-day chart. Moving gold to the bank doesn't count as income or spending.
- **Drop tracker**: counts your attempts at the mounts, toys and transmog you farm, per boss, creature or container. Only kills you took part in count. When the item finally drops, it shows a banner and takes a screenshot.
- **Concentration tracker**: profession concentration on every character, sorted by which pool fills up first. The restore rate is measured from your own play rather than assumed.
- **Currency, reputation and item trackers**, a **loot log** with item level and upgrade tier, and a **skyriding bar** for vigor, Second Wind and Whirling Surge.

### Settings and layout

- A searchable, resizable settings window with live preview: every change applies at once, with no reload.
- Edit mode: unlock one frame at a time, drag it, nudge it with the arrow keys, or type exact coordinates. Positions are saved per character or per screen resolution.
- A minimap button with quick toggles, and an entry in the game's Escape menu.

## How it's built

- About 41,000 lines of Lua in 93 files, on the WoW API and LibSharedMedia-3.0.
- A settings registry with one row per setting: its default, how it's saved and the profile export all come from that row.
- Versioned saved data with a migration framework, so an upgrade runs every migration it needs, in order.
- Released steadily from 0.5 in February 2026 to 2.1 in August; 2.2 is in development.
