# DS17 Game (MHXY)

A Fantasy-Westward-Journey (MHXY) variant of the DS17 R6 UF2: 17-key numpad with one-press macros preloaded. Same hardware as the standard DS17, only the firmware differs (USB PID `0x4A1A`).

## 1. Specs

- 17 keys (5×4 direct matrix), APM32F103CBT6, per-key WS2812
- Two layers: press = macro; hold the wide bottom-left `0` (ALT) = native game shortcuts / loop toggles
- USB: VID `0x4A17` / PID `0x4A1A`
- Remap via cat / VIA online (8 dynamic layers, 32 macro slots)

## 2. Layout

Red = press (macro), blue = hold `0` (ALT), `∞` = loop toggle (press again to cancel).

<img src="/img/2026/12/21/ds17_game_keys.png" alt="DS17 MHXY shortcuts" style="max-width:520px; width:100%; border-radius:6px; display:block; margin:0 auto;">

```
┌─────┬─────┬─────┬─────┐
│ NUM │  /  │  *  │  -  │
├─────┼─────┼─────┼─────┤
│  7  │  8  │  9  │  +  │   + is the right vertical key (2u tall)
├─────┼─────┼─────┤     │
│  4  │  5  │  6  │     │
├─────┼─────┼─────┼─────┤
│  1  │  2  │  3  │ ENT │   ENT is the right vertical key (2u tall)
├─────┼─────┼─────┤     │
│  0 (2u wide)    │  .  │   0 is the wide bottom-left key = ALT
└─────────────────┴─────┘
```

## 3. Shortcuts (core)

| Key | Press (macro layer) | Hold ALT (native layer) |
| :-- | :-- | :-- |
| `NUM` | Hide: `F9` + `Alt+H` | Rapid⭮: infinite left-click loop, random 1–999ms |
| `/` | Map: `Tab` | Mob⭮: random click near cursor every 10s |
| `*` | Swap: `Ctrl+Tab` | Auto-shout⭮: `↑ Enter` every 15s |
| `-` | All-F8: `F8` across 5 windows | World: `↑ Enter Ctrl+Tab` across 5 windows |
| `7` | All-attack: `Alt+Q Alt+Q Alt+A` ×5 | `Alt+Q` |
| `8` | All-defend: `Alt+D Alt+D` ×5 | `Alt+W` |
| `9` | Atk-def: `Alt+Q Alt+D` ×5 | `Alt+E` |
| `+` | Swap-monster: `Alt+A Lclick Alt+A Lclick` | Delayed swap: same with a random pause |
| `4` | Def-atk: `Alt+D Alt+Q Alt+A` ×5 | `Alt+T` |
| `5` | Magic-pick: `Alt+S Lclick Alt+Q Ctrl+Tab` | `Alt+A` |
| `6` | Attack-pick: `Alt+S Lclick Alt+A Ctrl+Tab` | `Alt+S` |
| `1` | Catch: `Alt+G Lclick Alt+D Ctrl+Tab` | `Alt+D` |
| `2` | F4-attack: `F4` across 5 windows (TBC) | `Alt+F` |
| `3` | RGB toggle | `Alt+G` |
| `ENT` | Stop: abort all macros | Stop: abort all macros |
| `0` (wide) | **Hold = ALT layer** | — |
| `.` | `F1` | `Alt+X` |

## 4. Notes

- ⭮ = loop toggle: press the same key again to cancel; Rapid, Mob and Auto-shout can run at the same time.
- Anything without ⭮ runs once and stops.
- Macros are non-blocking: keep typing and switching layers while one runs.
- `ESC` aborts the running sweep macro (does not affect loop macros).
- "across 5 windows" = send the same sequence to `WINS` (default 5) windows, switching with `Ctrl+Tab`.
- Unconfirmed macros (Queue / QZM / WinSwap / F4-dark) live in the firmware's custom-key list with no action; drag them onto any key from the cat/VIA Custom menu.

## 5. Flashing (UF2 drag)

- Double-press RESET on the PCB, a `UF2BOOT` drive appears; drop the `.uf2` in and it writes and reboots.
- Alternative: hold the top-left `NUM` while plugging in USB to enter the bootloader.
- Recovery: hold `NUM` while plugging in, or flash the bootloader to `0x08000000` with ST-Link the first time.

## 6. Drivers

- cat (recommended, no JSON): [cat.micah.vip](https://cat.micah.vip/)
- CZMAO VIA: [via.micah.vip](https://via.micah.vip/) (CN) / [micahyy.github.io](https://micahyy.github.io/) (global)
