## Overview

Plays button macros on a Nintendo Switch 2 from a Windows PC. The PC's Bluetooth dongle pretends to be an Xbox Wireless Controller, and an 8BitDo adapter in the Switch 2 dock pairs with it as if it were the real thing, passing the inputs on.

```
macro file > xbox-emu (WSL, BlueZ) > Bluetooth dongle > 8BitDo adapter > Switch 2 dock
```

## Features

- Macros are plain text: `B` taps B, `A B 0.5` holds A and B for half a second, `hold LT` keeps a trigger pressed, `wait 1.5` pauses and `loop` repeats the file. Sticks and triggers take analog values.
- The whole file is checked before anything is sent, so a typo is reported with its line number instead of stopping a run halfway.
- Timing runs on a schedule clock, so long loops don't drift.
- A small console: Enter starts and stops the macro, buttons can be pressed by typing them, and `run` switches to another macro.

## How it works

- A BlueZ GATT server and Bluetooth Low Energy advertiser, built from a recording of a real Xbox controller: its advertisement, services, 283-byte HID report map and 16-byte input report.
- The 8BitDo skips service discovery and goes straight to the real controller's handles, so the emulator pins every GATT handle to the same address the real pad uses.
- Runs in WSL2 on a custom-built 6.6 Linux kernel with Bluetooth support, with the USB dongle passed through from Windows.
- About 1,500 lines of Python, typed with strict mypy and tested with pytest without any Bluetooth hardware.

## What didn't work

The first version pretended to be a Switch Pro Controller. The PC side worked, but neither the Switch 2 nor the 8BitDo ever tried to connect, so the project switched to emulating an Xbox controller over Bluetooth Low Energy.
