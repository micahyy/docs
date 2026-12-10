# Rush68

[QQ Group]

    677654482

## 2. Specifications

| Item       | Value        | Note                        |
| ---------- | ------------ | --------------------------- |
| Layout     | 65% (ANSI)   | 68 keys                     |
| Switches   | Mechanical   | 3-pin / 5-pin               |
| Polling    | 8 kHz        | USB OTG-HS, bInterval=1     |
| Latency    | 0.125 ms     |                             |
| N-Key Rollover | Supported | Toggle in driver "Features" |
| Lighting   | Per-key + bar | 72 main LEDs + 15 bar LEDs  |
| Connector  | Type-C       |                             |
| Mode       | Wired only   | No BT / 2.4G                |
| Remappable | Full         | Saved on device             |

## 3. Shortcuts (factory keymap)

The Fn key sits at the bottom-right row, between Right Alt and Right Ctrl.

| Shortcut          | Function      | Note                  |
| ----------------- | ------------- | --------------------- |
| FN + `            | Esc           |                       |
| FN + 1~0          | F1~F10        |                       |
| FN + - / =        | F11 / F12     |                       |
| FN + Backspace    | Delete        |                       |
| FN + Home         | PrtSc         | top-right Home key    |
| FN + End          | ScrLk         |                       |
| FN + K            | Insert        |                       |
| FN + L            | Home          |                       |
| FN + '            | ↑             |                       |
| FN + ←            | Factory reset | clears all settings   |

No lighting shortcuts exist on the default layer; all lighting (key / underboard / bar) is adjusted in the driver "Lighting" page.
You can bind RGB_TOG, RGB_MOD and other function keys to any key in the driver if needed.

## 4. Driver

No JSON file is needed with the online drivers:

[cat.micah.vip](https://cat.micah.vip/) (recommended)

[via.micah.vip](https://via.micah.vip/)

[micahyy.github.io](https://micahyy.github.io/) (overseas)

With the official VIA app, download the JSON definition (keyboard name cat_rush68_hx) and follow the VIA guide.

## 5. Flashing

- Hold the top-left ` key while plugging in USB → UF2 drive appears, drop the .uf2 file in
- Or click "Enter BOOT" on the driver "Features" page
- Firmware updates keep your keymap and lighting settings
