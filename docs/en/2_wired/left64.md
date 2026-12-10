---
title: left64
status: stable
updated: 2026-12-10
---

# left64 (65% · 64 keys)

CZMAO left64 (a35) · 65% layout, 64 keys · STM32F103 · wired only · QMK + VIA web driver · full-board RGB (UF2 drag-and-drop flashing)

## 1. Overview

- 65% layout, 64 keys (dedicated arrow cluster + right-side Del/Up)
- Wired only, Type-C
- MCU: STM32F103 (APM32F103-compatible) with **uf2boot** — flashing is as easy as dropping a file onto a USB drive
- On-board WS2812 RGB LEDs, PWM-driven (B13)
- QMK + VIA web driver (both the cat driver and the CZM build of VIA work, no local software needed)
- Force NKRO by default / 1K polling rate / no battery

**USB device ID**: `0x7F89:0x4A35` (cat / VIA use this pair to recognise the board)

## 2. Switches & indicators

- Port: Type-C (no cable included with the kit or PCB)
- Power-on hint: RGB runs a red→green→blue self-test at boot — this is normal
- Enter flash mode: recommended to click "Enter Bootloader" in the driver's Functions page (see §3, §5) — a **`UF2BOOT`** USB drive appears
- Mode switch: *N/A (single-mode, wired only)*

## 3. Shortcuts / combo keys (factory three-layer layout)

`Fn` is the key on the bottom row between the right Alt and the Left arrow. **Hold Fn to enter layer 1**; while on layer 1 press the key at the **right-Alt position** (`MO(2)`) to **momentarily enter layer 2** (lighting / system). Releasing everything returns to the base layer. Every key is remappable in the driver.

### Layer 1 (hold Fn)

| Physical key | QMK keycode | Description |
| :-- | :-- | :-- |
| Top row 1–0 / - = / Backspace | Esc · F1–F12 · Del | F-row + delete |
| Q | `↑` | Up arrow |
| A / S / D | `←` / `↓` / `→` | Left / Down / Right arrows |
| P / `[` / `]` | Play·Pause / Vol − / Vol + | Media |
| `,` / `.` | Previous / Next track | Media |
| Left Win | `GU_TOGG` | Toggle Win-key lock |
| Left Alt | `QK_LOCK` | Key lock |
| Right Alt | `MO(2)` | Enter layer 2 (lighting / system, hold) |

### Layer 2 (hold Fn + Right Alt)

| Physical key | QMK keycode | Description |
| :-- | :-- | :-- |
| Esc | `EE_CLR` | Factory reset (clears keymaps / macros) |
| Caps | `CL_TOGG` | Control / Caps-Lock toggle |
| Left Shift | `RM_TOGG` | Turn RGB on / off |
| Z | `RM_NEXT` | Next RGB effect (cycles the 47 animations) |
| S / D / F / G | `RM_HUEU` / `RM_SATU` / `RM_VALU` / `RM_SPDU` | Hue + / Sat + / Val + / Speed + |
| X / C / V / B | `RM_HUED` / `RM_SATD` / `RM_VALD` / `RM_SPDD` | Hue − / Sat − / Val − / Speed − |
| N | `NK_TOGG` | Toggle NKRO / 6KRO |
| Left Ctrl | `CG_TOGG` | Ctrl / Caps swap toggle |
| Left Alt | `QK_BOOT` | Enter Bootloader (mounts `UF2BOOT`) |

- While layer 1 is active the `Fn` key's LED lights up as a hint; when `Caps Lock` is on its two under-key LEDs (LED 28/29) turn white.
- The driver's "Functions" menu also offers three one-click actions — easier than the key combos: **Factory reset**, **NKRO on/off**, **Enter Bootloader**.

## 4. Lighting

- Default effect: Cycle Up/Down (`cycle_up_down`), RGB on by default
- Effect count: **48 entries** — All Off plus 47 animations, the same table DS22 R6 / DS17 R6 use. Four of them (Jellybean Raindrops, Pixel Rain, Pixel Flow, Digital Rain) ignore colour, so the web driver hides the colour picker while one is selected.
- Max brightness: capped at 160 (~63%) on the firmware side; adjustable in the driver.
- Customization tool:
  - **cat driver (recommended, no JSON needed)**: [cat.micah.vip](https://cat.micah.vip/) — CZM's own web driver. It recognises the board straight away, checks the firmware version and offers the update download.
  - CZM build of VIA (no JSON needed): [via.micah.vip](https://via.micah.vip/) (China) / [micahyy.github.io](https://micahyy.github.io/) (elsewhere) — same keymap definitions as cat.

## 5. Firmware upgrade *(UF2 drag-and-drop, no QMK Toolbox)*

**How to flash (.uf2):**

1. Enter flash mode: click "Enter Bootloader" in the driver's Functions page (or on the keyboard: hold Fn + Right Alt to reach layer 2, then press the `QK_BOOT` key at the layer-2 left-Alt position);
2. A **`UF2BOOT`** USB drive appears on your computer;
3. **Drag** the `.uf2` below onto the `UF2BOOT` drive — it writes and reboots automatically, nothing else to do.

Flashing the wrong file or interrupting midway will not brick the board: repeat step 1 and drop the correct file again.

### Downloads

| File | Purpose | How to flash | Date | Size |
| :-- | :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_via_261210_v102.uf2" download>czmao_a35_left64_via_261210_v102.uf2</a> | **Routine update (recommended)**: app only, keeps the bootloader | Drag onto `UF2BOOT` | 2026-12-10 | 96 KB |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_combined_261210_v102.uf2" download>czmao_a35_left64_combined_261210_v102.uf2</a> | Full image (16 KB bootloader + app): use if the bootloader was wiped | Drag onto `UF2BOOT` | 2026-12-10 | 256 KB |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_combined_261210_v102.bin" download>czmao_a35_left64_combined_261210_v102.bin</a> | Raw image of the same full firmware | **ST-Link / SWD** at `0x08000000` | 2026-12-10 | 128 KB |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_combined_261210_v102.hex" download>czmao_a35_left64_combined_261210_v102.hex</a> | Intel HEX form of the same full image | HEX-capable programmer / SWD | 2026-12-10 | 360 KB |

### What changed on 2026-12-10 (firmware 1.0.2)

- **Switched to the vendor factory three-layer keymap**: base layer (top-left Esc) + an Fn layer (F1–F12 / media / arrows / Win lock) + a lighting·system layer (per-channel RGB, NKRO, factory reset, enter Bootloader). See §3.
- **Remapped the RGB keycodes to this QMK tree's names**: the shipped file's legacy `RGB_*` codes were replaced with `RM_TOGG / RM_NEXT / RM_HUEU.. / RM_SPDD`; builds with zero warnings.
- **Added LED status indicators**: `Caps Lock` lights its two under-key LEDs (LED 28/29); being on Fn layer 1 lights the `Fn` key LED (LED 65).
- **VIA "Functions" menu and the B13 power-on reset are kept**: factory reset / NKRO / enter-Bootloader buttons, driver recognition and LED power-on timing are unaffected.
- **Firmware version 1.0.1 → 1.0.2**: cat uses this to offer the update.

### What changed on 2026-12-10 (firmware 1.0.1)

- **Made it compilable**: left64 previously shipped as a half board (missing keymap and board files). This version fills in the scaffold using the same template as DS22 R6 and produces a working `.uf2`.
- **Unified the effect table with DS22 / DS17 R6**: 47 animations enabled (besides All Off); Alphas Mods, Gradient Up/Down and Gradient Left/Right turned off since they show no visible change on this layout.
- **Fixed effect-index mismatch**: the driver dropdown is rebuilt from the firmware enum as 48 entries, so selecting A lights A — no more "pick A, get B".
- **Fixed the layout**: the VIA definition is rebuilt as 5×14, 64 keys; a malformed matrix string previously made some keys unclickable.
- **Auto-reconnect after factory reset**: after clearing EEPROM the keyboard disconnects and reconnects itself, no manual page refresh needed.
- **Storage layout untouched**: no macro-count expansion enabled, so existing saved keymaps stay valid.

## 6. What happens after a factory reset

On layer 2 press `EE_CLR` (Esc position), or click "Factory reset" in the VIA/cat driver "Functions" page. The keyboard will: clear all custom keymaps → disconnect from USB for about half a second → reconnect. The driver page in your browser reconnects automatically — **no manual refresh needed**.

## 7. Notes

- Cable: no Type-C cable included with the kit or PCB
- 65% layout: the right-side `Del` and `↑` share the two stacked slots; confirm placement against the PCB silkscreen / driver preview
- Before flashing `.uf2`, make sure a `UF2BOOT` drive mounted; if it didn't, the bootloader differs — flash the full `.bin` over SWD instead
- Dim lighting: firmware caps max brightness at 160; raise RGB Val in the driver if needed

## 8. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Dropping `.uf2` does nothing / won't boot | Not really in Bootloader | Click "Enter Bootloader" in the driver (or Fn + Right Alt into layer 2, then `QK_BOOT`); confirm the `UF2BOOT` drive before dropping the file |
| Lights off | RGB toggled off (`RM_TOGG`) or brightness 0 | Fn + Right Alt into layer 2, press the Left-Shift position to turn on; raise brightness in the driver |
| Selecting an effect lights a different one | Old definition / old firmware | Update to the 1.0.2 (2026-12-10) firmware; definitions are synced on cat / via |

## 9. Specifications

| Spec | Value | Notes |
| :------- | :------ | :------ |
| Layout | 65% · 64 keys | 5×14 matrix |
| Connection | Wired only | Type-C |
| MCU | STM32F103 (APM32F103-compatible) | 128 KB flash |
| Bootloader | uf2boot | Drop `.uf2` to flash |
| RGB | On-board WS2812 | PWM-driven, B13 |
| Effects | 48 (All Off + 47) | Same table as DS22 / DS17 R6 |
| Polling rate | 1K Hz | |
| Anti-ghosting | Full (force NKRO by default) | Switch back to 6KRO in the driver "Functions" page |
| Firmware | QMK | |
| Driver | VIA (web) | cat.micah.vip / via.micah.vip |
| USB ID | `0x7F89:0x4A35` | |
| Device version | 1.0.2 | 2026-12-10 |
| Open source | Yes | github-micahyy / gitee-CZMao |
