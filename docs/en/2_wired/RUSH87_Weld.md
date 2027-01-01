# Rush87-Weld

[QQ Group]

    677654482

## 2. Specifications

| Item          | Value        | Note                                                  |
| ------------- | ------------ | ----------------------------------------------------- |
| Layout        | TKL full size | Top F-row has 12 / 13 key footprints, see section 4    |
| Polling       | 8 kHz        | USB OTG-HS, bInterval=1                                |
| Latency       | 0.125 ms     |                                                        |
| Debounce      | 1~5 ms, 5 steps | Driver "Controls > Input"; default 1 ms, saved on device |
| N-Key Rollover| Supported    | Toggle on the driver "Features" page, USB only          |
| Lighting      | None         | No WS2812 on board; only Caps Lock / Scroll Lock LEDs   |
| Connector     | Type-C       |                                                        |
| Mode          | Wired only   | No BT / 2.4G                                           |
| Remappable    | Yes          | 3 layers (Base / Fn / Fn2), saved on device                |
| Driver name   | Rush87-Weld  | VID 0x4A17 / PID 0x4A87                                |

## 3. Shortcuts (factory keymap)

There are two Fn keys: the one right of Right Shift (labeled "Fn2" on PCB), and the one between Right Alt
and Right Ctrl in the bottom row (labeled "Fn").

| Shortcut               | Function                 | Note                    |
| ---------------------- | ------------------------ | ----------------------- |
| FN + F1 / F2           | Screen brightness down / up |                      |
| FN + F4                | My Computer              |                         |
| FN + F5                | Media select             |                         |
| FN + F6 / F7 / F8      | Previous / Play-Pause / Next |                     |
| FN + F10 / F11 / F12   | Mute / Volume down / Volume up |                 |
| FN + P                 | Play / Pause             | Consumer page           |
| FN + Backspace         | Calculator               |                         |
| FN + ←                | Previous track           |                         |
| FN + →                | Next track               |                         |
| FN + ↑                | Volume up                |                         |
| FN + ↓                | Volume down              |                         |
| FN + ScrLk             | Enter bootloader         | same as the driver button |
| FN2 + ESC              | Factory reset            |                         |
| FN2 + Left Ctrl        | Enter bootloader         |                         |
| FN2 + N                | N-Key Rollover toggle    |                         |

No lighting shortcuts exist because the board has no lighting. Bind any spare key to a
media, system or layer key in the driver if you need more.

## 4. Two F-row variants

The top F-row is built from two overlapping footprints on the PCB:

- 13-key variant: F1~F13. Switch the layout option to "F13" in the driver, otherwise the
  right-most key (matrix 0,13) is not drawn.
- 12-key variant: F1~F12, where matrix 0,9 is its F8.

One matrix position can only carry one keycode; the factory keymap follows the 13-key
variant. With the 12-key variant just remap the few affected keys in the driver - it is
saved on the device.

## 5. Driver

No JSON file is needed with the online drivers:

[cat.micah.vip](https://cat.micah.vip/) (recommended)

[via.micah.vip](https://via.micah.vip/)

[micahyy.github.io](https://micahyy.github.io/) (overseas)

The driver "Features" page exposes: N-Key Rollover toggle, Factory reset, Enter Bootloader.

The driver "Controls > Input" page offers a 1 / 2 / 3 / 4 / 5 ms debounce selector: lower is
faster, higher absorbs more switch chatter. A keypress is reported on the frame it is detected,
so the setting only controls how long the key is ignored afterwards - reducing it does not add
first-key latency. The selection is stored on the keyboard and survives a power cycle; "Factory
reset" returns it to 1 ms.

With the official VIA app, download the JSON definition (keyboard name Rush87-Weld) and
follow the VIA guide:

<a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_weld.json" download>czmao_rush87_weld.json</a> (2026-12-22, 8.2 KB)

## 6. Flashing

- Hold the top-left `Esc` key while plugging in USB - a UF2 drive appears, drop
  `czmao_rush87_weld_via_20270101-095800.uf2` from the table below into it
- Or click "Enter Bootloader" on the driver "Features" page, same result
- Before flashing the 2027-01-01 build, export your custom keymap from the driver as a
  backup: this particular update resets saved keymaps once; later updates will not

## 7. Firmware downloads

| File | Purpose | Date | Size |
| :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87Weld/czmao_rush87_weld_via_20270101-095800.uf2" download>czmao_rush87_weld_via_20270101-095800.uf2</a> | **Regular upgrade**: application only, bootloader kept; drop it into the UF2 drive | 2027-01-01 | 53 KB |
| <a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_weld.json" download>czmao_rush87_weld.json</a> | VIA keymap definition (keyboard name Rush87-Weld); not needed with the online drivers | 2026-12-22 | 8.2 KB |

The previous `czmao_rush87_weld_via_20261224-094643.uf2` (2026-12-24) and the older
`..._20261222-201356.uf2` have been withdrawn.

### Changelog

- 2027-01-01: fixed occasional double keypresses when typing fast; fixed the keyboard needing
  to be unplug/replug after the PC wakes from sleep. Note: this update resets custom keymaps
  once - export a backup before flashing.
- 2026-12-24: added the Fn2 layer; shortcuts finalized for 87-key layout.

## 8. Compatible case

| Product | Case | Status |
| :-- | :-- | :-- |
| RUSH87-Weld | Seal80 | Verified |
