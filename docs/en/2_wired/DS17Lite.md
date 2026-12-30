# DS17Lite

A 17-key wired numpad (no knob), running our own non-QMK firmware. It is the trimmed-down Lite version of the [DS17](/en/2_wired/DS17).

## 1. Basics

| Spec | Value | Note |
| :----------- | :--------------- | :------------- |
| Keys | 17 | 5×4 matrix, 3 empty |
| Layers | 4 (factory 0–3, all editable in VIA) | |
| Mode | Wired only | |
| Port | Type-C | |
| Lighting | RGB switch lights, 17 WS2812 | |
| Firmware | Custom v2 (non-QMK) | |
| Remap driver | VIA (cat.micah.vip / via.micah.vip) | driver-free, auto-detected online |
| Rollover | 6-key rollover | No N-key rollover (NKRO) |
| Polling rate | ~200 Hz | |
| Switches | Mechanical / 3-pin / 5-pin | hot-swap sockets |
| VID / PID | 0x4A17 / 0x4A52 | |

## 2. Key layout (default layer 0)

```
┌──────┬──────┬──────┬──────┐
│  -   │NUM/FN│  /   │  *   │  ← NUM: tap = NumLock, hold = layer 1
├──────┼──────┼──────┼──────┤
│  +   │  7   │  8   │  9   │
├──────┼──────┼──────┼──────┤
│      │  4   │  5   │  6   │
├──────┼──────┼──────┼──────┤
│  0   │  1   │  2   │  3   │
├──────┼──────┼──────┼──────┤
│      │      │  .   │ENTER │
└──────┴──────┴──────┴──────┘
```

## 3. Layers

| Layer | How to enter | Purpose |
| :-- | :-- | :-- |
| 0 (default) | — | Numpad |
| 1 | Hold NUM (LT) | Lighting controls (table below) |
| 2 | Edit in driver | Reserved, empty |
| 3 | Edit in driver | Reserved, empty |

Layers 2 / 3 ship empty and are free to remap in the driver.

## 4. Lighting shortcuts (hold NUM for layer 1, then press)

| Shortcut | Function | Note |
| :-- | :-- | :-- |
| Tap NUM | Toggle NumLock | With lights on, NumLock on → the NUM key glows white |
| FN + `0` | Cycle light effect | |
| FN + `7` | Lights on / off | Turns switch lights off; press again to restore the last effect |
| FN + `8` | Saturation + | |
| FN + `2` | Saturation − | |
| FN + `4` | Hue + | |
| FN + `6` | Hue − | |
| FN + `-` | Brightness + | |
| FN + `+` | Brightness − | |

## 5. Light effects & indicators

- **5 effects**: All Off, Breathing, Left-Right, Rainbow, Hue Wave. Cycle with FN + `0`, toggle on/off with FN + `7`.
- **NumLock indicator**: the NUM key glows white when NumLock is on and the lights are not turned off.
- This model has **no separate layer indicator**: holding NUM to enter the function layer no longer lights an extra key.
- When lights are off (All Off or FN+7), the NumLock indicator also turns off.
- The online driver [cat.micah.vip](https://cat.micah.vip/) auto-detects DS17Lite — **no manual JSON import needed**.

## 6. Firmware update

DS17Lite uses the CH552 ISP bootloader — **not a UF2 drag-and-drop**:

1. In the online driver ([cat.micah.vip](https://cat.micah.vip/) / [via.micah.vip](https://via.micah.vip/)) click **“Enter bootloader / update mode”**; the keyboard enters ISP (USB device becomes `CH552 ROM`);
2. Open [WCHISPTool](https://www.wch.cn/downloads/WCHISPTool_Setup_exe.html), select **CH552**, load the `.hex` below, and start programming;
3. When done, unplug and replug USB once.

If the driver can't connect (bad flash / bricked): hold the top-left **`-` (minus)** key → plug in USB → release after 3 seconds to force ISP mode.

### Firmware download

| File | Description | Date | Size |
| :-- | :-- | :-- | :-- |
| <a href="/downloads/firmware/DS17Lite/DS17Lite_v2.hex" download>DS17Lite_v2.hex</a> | v2 firmware: LT(1) + on/off toggle + breathing, 5 effects, NumLock indicator | 2026-12-30 | 39.4 KB |
| <a href="/downloads/firmware/DS17Lite/DS17Lite_v2_via.json" download>DS17Lite_v2_via.json</a> | VIA definition (already built into the online driver) | 2026-12-30 | — |

> Changelog: the 2026-12-30 build turns the NUM key into a NumLock indicator, removes the layer indicator, and trims the effects to 5 (All Off / Breathing / Left-Right / Rainbow / Hue Wave).

## 7. Factory reset

Click the **“Factory reset”** button on the driver's **System** page to clear custom keymaps and reboot. This model does not map factory reset to a physical shortcut, to save firmware space.

## 8. Difference from the standard DS17 (R6)

The DS17 family has two versions with different firmware and hardware that **cannot be cross-flashed** — don't buy or flash the wrong one:

| Item | DS17Lite (this page) | DS17 standard (R6) |
| :-- | :-- | :-- |
| Main chip | WCH CH552T | STM32F103 |
| Firmware | Custom v2 (non-QMK, SDCC) | QMK |
| Keys / matrix | 17 keys, 5×4 (3 empty) | 17 keys, 5×4 |
| Matrix scan | COL2ROW, 5 ms software debounce | COL2ROW, QMK matrix scan |
| Layers | 4 (0–3, layers 2/3 ship empty) | 8 |
| Polling / scan | ~200 Hz (5 ms per round) | 1000 Hz |
| Rollover | 6-key rollover (no NKRO) | N-key rollover (NKRO) |
| Light effects | 5 | 48 |
| Lighting | 17 WS2812, custom effects | RGB Matrix (QMK) |
| NumLock indicator | Yes (the NUM key) | Yes |
| Layer indicator | No | No |
| USB speed | Full-speed 12 Mbps | Full-speed 12 Mbps |
| Flashing | CH552 ISP + WCHISPTool | UF2 drag / QMK Toolbox |
| Remap driver | cat / via auto-detect (custom def) | Standard VIA |
| USB VID / PID | 0x4A17 / 0x4A52 | 0x4A17 / 0x4A19 (UF2) |

The main chip, bootloader and lighting engine are entirely different, so **firmware cannot be cross-flashed**. Tell them apart by the model name in the driver: the one with “Lite” is this board.

See the [DS17 manual](/en/2_wired/DS17) for the standard version.
