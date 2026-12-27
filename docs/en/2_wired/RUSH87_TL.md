# Rush87-TL

[QQ Group]

    677654482

## 2. Specifications

| Item          | Value        | Note                                                  |
| ------------- | ------------ | ----------------------------------------------------- |
| Layout        | TKL full size, 87 keys | Standard ANSI, single F-row footprint         |
| Polling       | 8 kHz        | USB OTG-HS, bInterval=1                                |
| Latency       | 0.125 ms     | Measured scan rate ~19800/s, 2.5x margin for 8K         |
| Debounce      | 1~5 ms, 5 steps | Driver "Controls > Input"; default 1 ms, saved on device |
| N-Key Rollover| Supported    | Toggle on the driver "Features" page, USB only          |
| Lighting      | 91 per-key + 26 back-lit bar | PC6 → WS2812 (per-key), PC8 → WS2812 (bar), both hard PWM + DMA |
| Connector     | Type-C       |                                                        |
| Mode          | Wired only   | No BT / 2.4G                                           |
| Remappable    | Yes          | 4 layers, saved on device                              |
| Driver name   | Rush87-TL    | VID 0x4A17 / PID 0x544C                                |

## 3. Shortcuts (factory keymap)

Two bottom-row Fn keys: **Fn** is the Right GUI position (`MO(1)`), **Fn2** is the Right Alt position (`MO(2)`). The Right Ctrl position stays as `KC_RCTL`. On the Fn layer the same Right Alt key is now `MO(2)` (Fn + Right Alt enters the Fn2 layer).

### 3.1 Fn layer (lighting / media)

| Shortcut             | Function                                          | QMK keycode |
| -------------------- | ------------------------------------------------- | ----------- |
| FN + Right Shift     | Per-key lighting on/off                            | `RM_TOGG`   |
| FN + Z               | Per-key effect next                                | `RM_NEXT`   |
| FN + A / S / D / F   | Brightness / Hue / Saturation / Speed up           | `RM_VALU/HUEU/SATU/SPDU` |
| FN + X / C / V / B   | Brightness / Hue / Saturation / Speed down         | `RM_VALD/HUED/SATD/SPDD` |
| FN + P               | Play / Pause                                       | `KC_MPLY`   |
| FN + ←               | Previous track                                     | `KC_MPRV`   |
| FN + →               | Next track                                         | `KC_MNXT`   |
| FN + ↑               | Volume up                                          | `KC_VOLU`   |
| FN + ↓               | Volume down                                        | `KC_VOLD`   |
| FN + Backspace       | Open Calculator                                    | `KC_CALC`   |
| FN + Right Alt       | Enter Fn2 layer                                    | `MO(2)`     |
| FN + Right GUI       | Game mode (locks Win key)                          | `GU_TOGG`   |
| FN + PAUS            | Enter bootloader                                   | `QK_BOOT`   |

The top-row `FN + F1..F12` media / system bindings have been removed (transparent on the Fn layer, so `FN + F-key` = plain `F-key`); only `FN + PAUS` is kept to enter the bootloader.

### 3.2 Fn2 layer (system / back-lit bar)

| Shortcut             | Function                                                          | QMK keycode    |
| -------------------- | ----------------------------------------------------------------- | -------------- |
| FN2 + ESC            | Factory reset                                                     | `EE_CLR`       |
| FN2 + Left Ctrl      | Enter bootloader                                                  | `QK_BOOT`      |
| FN2 + N              | N-Key Rollover toggle                                             | `NK_TOGG`      |
| FN2 + Left Shift     | Back-lit bar on/off (re-press returns to last effect)              | `CZMB_TOGG`    |
| FN2 + Z              | Back-lit bar effect next (skips off)                              | `CZMB_NEXT`    |
| FN2 + A / S / D / F  | Bar brightness / hue / saturation / speed up                       | `CZMB_VALU/HUEU/SATU/SPDU` |
| FN2 + X / C / V / B  | Bar brightness / hue / saturation / speed down                     | `CZMB_VALD/HUED/SATD/SPDD` |

Unmapped keys on the Fn2 layer keep their base function (`_______`), so typing still works while the layer is held.

## 4. Lighting

- **91 per-key LEDs**: 36 QMK `rgb_matrix` effects, brightness / speed / color on the driver "Lighting › Per-key" page. Default brightness 140, cap 170 (91 LEDs at full would exceed the USB 500 mA limit).
- **26 back-lit bar LEDs**: 12 effects on the driver "Lighting › Back Bar" page, independent of the per-key layer. Power-on default is rainbow-swirl at brightness 120, non-persistent (not saved to EEPROM).
- **Status indicators reuse per-key LEDs**: Caps Lock lights the 2 LEDs under the Caps key, Scroll Lock lights the ScrLock key, holding Fn lights the Fn key. All white; disabled while host is suspended.
- **Status LEDs stay on after per-key lighting is off** (customer requirement): `Fn+LSFT` turns off the 91-LED effect layer, but status LEDs are refreshed by `matrix_scan_kb()` on state change plus a 200 ms safety net.
- **Multi-LED keys light up fully**: Space (5 LEDs) and Caps (2 LEDs) light every LED in the key, not just the last one hit (reactive / splash / typing effect family).

## 5. Driver

No JSON file is needed with the online drivers:

[cat.micah.vip](https://cat.micah.vip/) (recommended)

[via.micah.vip](https://via.micah.vip/)

[micahyy.github.io](https://micahyy.github.io/) (overseas)

The driver "Features" page exposes: N-Key Rollover toggle, Factory reset, Enter Bootloader.

The driver "Controls › Input" page offers a 1 / 2 / 3 / 4 / 5 ms debounce selector: lower is faster, higher absorbs more switch chatter. A keypress is reported on the frame it is detected (`sym_eager_pk`), so the setting only controls how long the key is ignored afterwards - reducing it does not add first-key latency. The selection is stored on the keyboard and survives a power cycle; "Factory reset" returns it to 1 ms.

With the official VIA app, download the JSON definition (keyboard name Rush87-TL) and follow the VIA guide:

<a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_tl.json" download>czmao_rush87_tl.json</a> (2026-12-24, 6.9 KB)

## 6. Flashing

- Hold the top-left `Esc` key while plugging in USB - a UF2 drive appears, drop
  `czmao_rush87_tl_via_20261227-164500.uf2` from the table below into it
- Or click "Enter Bootloader" on the driver "Features" page, same result
- Firmware updates keep your keymap and settings; only "Factory reset" clears them

## 7. Firmware downloads

| File | Purpose | Date | Size |
| :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87TL/czmao_rush87_tl_via_20261227-164500.uf2" download>czmao_rush87_tl_via_20261227-164500.uf2</a> | **v1.3 update firmware**: application only, bootloader kept; drop it into the UF2 drive | 2026-12-27 | 86 KB |
| <a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_tl.json" download>czmao_rush87_tl.json</a> | VIA keymap definition (keyboard name Rush87-TL); not needed with the online drivers | 2026-12-24 | 6.9 KB |

This is the **v1.3 update firmware** of the Rush87-TL (upgrades v1.2; v1.0 shipped on the boards). Fixed / added: (1) **the back contour light bar turned itself back on after a power cycle when it had been switched off** - the bar mode was never stored in EEPROM, so every power-on reset it to the default effect; the bar mode (including "Off") is now saved to EEPROM and restored after a power cycle (brightness / speed / color still return to defaults); (2) key chatter when RGB is on (fixed in v1.2 by adding a settling delay before reading the columns, real hardware keeps the scan rate ~11700/s >= 8K); (3) the back contour light bar turns off correctly; (4) HID debug output (connect QMK Toolbox to print report rate / scan rate / debounce once per second). Shortcuts and the light-bar keys are unchanged, and updating keeps your saved keymap and settings. Shortcuts follow the finalized table in §3: the Fn-layer top-row F1~F12 are transparent (`Fn + F-key` = plain `F-key`), the Fn-layer Right Alt key is `MO(2)` (Fn + Right Alt enters Fn2), and the Fn2-layer back bar exposes all four parameters (brightness / hue / saturation / speed) up and down (10 `CZMB_*` keycodes in total).

## 8. Rush87-TL vs Rush87-Weld

| Item        | Rush87-TL                                          | Rush87-Weld                             |
| ----------- | -------------------------------------------------- | --------------------------------------- |
| Lighting    | 91 per-key + 26 back bar (WS2812 PWM+DMA)          | None (only Caps / Scroll Lock indicators) |
| Layers      | 4 (Base / Fn / Fn2 / spare)                        | 3 (Base / Fn / Fn2)                    |
| Fn2 layer   | Yes: `EE_CLR` / `QK_BOOT` / `NK_TOGG` / `CZMB_TOGG/NEXT` | Yes: `EE_CLR` / `QK_BOOT` / `NK_TOGG` (no lighting) |
| F-row       | Standard 12-key                                    | 12 / 13-key overlapping footprints      |
| Right-bottom| Right GUI = `MO(1)`, Right Alt = `MO(2)`, Right Ctrl = `KC_RCTL` | Key right of RShift = `MO(2)` (PCB "Fn2"), key between RAlt/RCtl = `MO(1)` (PCB "Fn") |
| Driver name | Rush87-TL / VID 0x4A17 / PID 0x544C                | Rush87-Weld / VID 0x4A17 / PID 0x4A87   |

Different PCB and case; the firmware is not interchangeable. What the two boards share is the 8 kHz MCU stack (AT32F405 + CherryUF2 bootloader + 1~5 ms adjustable debounce).

## 9. Compatible case

| Product | Case | Status |
| :-- | :-- | :-- |
| RUSH87-TL | Swagkeys Transition Lite | Dedicated PCB, not compatible with other cases |
