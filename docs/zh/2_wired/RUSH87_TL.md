# Rush87-TL

[QQ交流群]

    677654482

## 2.基本参数

| 规格     | 参数        | 备注                                   |
| ------ | --------- | ------------------------------------ |
| 配列     | TKL 全尺寸 87 键 | 标准 ANSI 布局，无 F 区多配列         |
| 回报率    | 8 kHz     | USB OTG-HS，bInterval=1               |
| 延迟     | 0.125 ms  | 实测扫描率 ~19800/s，供 8K 余量 2.5 倍        |
| 去抖     | 1~5 ms 五档可调 | 驱动「控制 > 输入性能」切换，默认 1 ms，切档即存盘 |
| 全键无冲   | 支持        | 驱动「系统功能」页开关，仅 USB 生效                  |
| 灯光     | 91 颗轴灯 + 26 颗背部轮廓灯带 | 轴灯 PC6 → WS2812，灯带 PC8 → WS2812，均走硬件 PWM+DMA |
| 键盘接口   | Type-C    |                                      |
| 连接模式   | 有线单模      | 无蓝牙 / 2.4G                           |
| 全键可自定义 | 是         | 4 层，改键即存盘                            |
| 驱动识别名  | Rush87-TL | VID 0x4A17 / PID 0x544C               |

## 3.快捷键（出厂默认键层）

Fn 有两颗：右下「右 Alt」位为 Fn2（`MO(2)`），右下「右 GUI」位为 Fn（`MO(1)`），最右「右 Ctrl」位保持 `KC_RCTL` 不变。Fn 层的同一颗「右 Alt」位已改为 `MO(2)`（`Fn + 右Alt` 进入 Fn2 层）。

### 3.1 Fn 层（灯效 / 媒体）

| 快捷键                | 功能                | QMK 键码      |
| ------------------ | ----------------- | ----------- |
| FN + 右 Shift        | 轴灯总开关             | `RM_TOGG`   |
| FN + Z              | 轴灯灯效切换            | `RM_NEXT`   |
| FN + A / S / D / F  | 亮度 / 色相 / 饱和 / 速度 加 | `RM_VALU/HUEU/SATU/SPDU` |
| FN + X / C / V / B  | 亮度 / 色相 / 饱和 / 速度 减 | `RM_VALD/HUED/SATD/SPDD` |
| FN + P              | 播放 / 暂停           | `KC_MPLY`   |
| FN + ←              | 上一曲               | `KC_MPRV`   |
| FN + →              | 下一曲               | `KC_MNXT`   |
| FN + ↑              | 音量 +              | `KC_VOLU`   |
| FN + ↓              | 音量 −              | `KC_VOLD`   |
| FN + Backspace      | 打开计算器             | `KC_CALC`   |
| FN + 右 Alt          | 进入 Fn2 层         | `MO(2)`     |
| FN + 右 GUI          | 游戏模式（锁 Win 键）      | `GU_TOGG`   |
| FN + PAUS           | 进入 Bootloader     | `QK_BOOT`   |

顶行 F1~F12 的媒体 / 系统快捷键已全部取消（Fn 层为透传，`Fn + F 键` = 原 `F 键`）；仅 `Fn + PAUS` 保留进 Bootloader。

### 3.2 Fn2 层（系统 / 背部灯带）

| 快捷键                | 功能                | QMK 键码         |
| ------------------ | ----------------- | --------------- |
| FN2 + ESC          | 恢复出厂设置             | `EE_CLR`        |
| FN2 + 左 Ctrl       | 进入 Bootloader     | `QK_BOOT`       |
| FN2 + N            | 全键无冲开 / 关          | `NK_TOGG`       |
| FN2 + 左 Shift      | 背部轮廓灯带开关（关后再按回到上次灯效） | `CZMB_TOGG`     |
| FN2 + Z            | 背部轮廓灯带灯效切换（跳过关闭）    | `CZMB_NEXT`     |
| FN2 + A / S / D / F  | 灯带 亮度 / 色相 / 饱和 / 速度 加 | `CZMB_VALU/HUEU/SATU/SPDU` |
| FN2 + X / C / V / B  | 灯带 亮度 / 色相 / 饱和 / 速度 减 | `CZMB_VALD/HUED/SATD/SPDD` |

Fn2 层未映射的键保持原功能（`_______`），可以盲打常规字符。

## 4.灯光

- **91 颗轴灯**：驱动「灯光 › 轴灯」页调 36 种 QMK `rgb_matrix` 灯效 / 亮度 / 速度 / 颜色。默认亮度 140、上限 170（满载超 USB 500 mA 限制，不建议拉满）。
- **26 颗背部轮廓灯带**：驱动「灯光 › 背部轮廓灯带」页调 12 种灯效，与轴灯分开控制。上电默认彩虹漩涡、亮度 120，掉电恢复默认（不进 EEPROM）。
- **状态指示灯复用键位轴灯**：Caps Lock 亮 Caps 键下 2 颗、Scroll Lock 亮 ScrLock 键、按住 Fn 亮 Fn 键，均为白色；主机挂起时不亮。
- **轴灯关掉后状态指示灯仍然亮**（客户定制）：`Fn+LSFT` 关的是 91 颗轴灯灯效，状态灯由 `matrix_scan_kb()` 补刷，仅在状态变化或每 200 ms 兜底时重画。
- **多灯键整键一起亮**：空格 5 颗、Caps 2 颗同时点亮（reactive / splash / typing 系列）。

## 5.驱动

在线驱动不需要 JSON：

[cat.micah.vip](https://cat.micah.vip/) （国内服务器，推荐）

[via.micah.vip](https://via.micah.vip/) （国内服务器）

[micahyy.github.io](https://micahyy.github.io/) （海外服务器）

驱动「系统功能」页可直接点：全键无冲开关、恢复出厂设置、进入 Bootloader。

驱动「控制 › 输入性能」提供 1 / 2 / 3 / 4 / 5 ms 去抖档位：数值越小响应越快，越大越能吸收触点抖动。按下当帧立即出键（`sym_eager_pk` 算法），档位只决定之后屏蔽多久，调小不会增加首键延迟；档位存键盘里，拔电重启保持，「恢复出厂设置」回到 1 ms。

使用官方 VIA 驱动时需下载 JSON（键盘名 Rush87-TL），并参照 VIA 使用教程：

<a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_tl.json" download>czmao_rush87_tl.json</a>（2026-12-24，6.9 KB）

## 6.刷写与升级

- 数据线插入时按住左上角 `Esc` 键 → 出现 UF2 可移动磁盘，把下表 `czmao_rush87_tl_via_20261227-164500.uf2` 直接拖进去
- 或驱动「系统功能」页点「进入 Bootloader」，效果相同
- 升级不会清除已保存的改键和配置；「恢复出厂设置」才会清空

## 7.固件下载

| 文件 | 用途 | 日期 | 大小 |
| :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87TL/czmao_rush87_tl_via_20261227-164500.uf2" download>czmao_rush87_tl_via_20261227-164500.uf2</a> | **v1.3 更新固件**：只含应用、保留引导，拖进 UF2 盘即可 | 2026-12-27 | 86 KB |
| <a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_tl.json" download>czmao_rush87_tl.json</a> | VIA 键位定义（键盘名 Rush87-TL），在线驱动不需要 | 2026-12-24 | 6.9 KB |

本版为 Rush87-TL 的 **v1.3 更新固件**（升级自 v1.2，v1.0 已随板出货），修复与新增：① **背部轮廓灯带关闭后掉电重启又自动点亮**——以前灯带模式不进 EEPROM，每次上电都回到默认灯效；现在灯带模式（含「关闭」）会保存到 EEPROM，掉电重启保持上次状态（亮度/速度/颜色仍为上电默认）；② 开 RGB 时的按键连击（v1.2 修，读列前加建立延时，真机确认扫描率约 11700/s ≥ 8K）；③ 背部轮廓灯带可正常关闭；④ HID 调试输出。快捷键与灯带键位不变，升级不会清除已存的改键与配置。快捷键以 §3 定稿表为准：Fn 层顶行 F1~F12 透传（Fn+F 键 = 原 F 键）、Fn 层右 Alt 位 = `MO(2)`（`Fn+右Alt` 进入 Fn2）、Fn2 层背部灯带亮度/色相/饱和/速度四个参数加减齐全（共 10 个 `CZMB_*` 键码）。

## 8.Rush87-TL 与 Rush87-Weld 的区别

| 项目        | Rush87-TL                              | Rush87-Weld                          |
| --------- | -------------------------------------- | ------------------------------------ |
| 灯光        | 91 颗轴灯 + 26 颗背部轮廓灯带（WS2812 PWM+DMA）     | 无（只有 Caps / Scroll Lock 两颗指示灯）        |
| 层数        | 4 层（Base / Fn / Fn2 / 备用）                | 3 层（Base / Fn / Fn2）                       |
| Fn2 层     | 有：`EE_CLR` / `QK_BOOT` / `NK_TOGG` / `CZMB_TOGG/NEXT` 一整套 | 有：`EE_CLR` / `QK_BOOT` / `NK_TOGG`（无灯光相关） |
| F 区配列     | 标准 12 键                                | 12 / 13 键双 footprint                  |
| 右下 Fn 位   | 右 GUI 位 `MO(1)`、右 Alt 位 `MO(2)`、右 Ctrl 位 `KC_RCTL` | 右 Shift 右一颗 = `MO(2)`（PCB 标注 Fn2），右下 R Alt 与 R Ctrl 之间那颗 = `MO(1)`（PCB 标注 Fn） |
| 驱动识别      | Rush87-TL / VID 0x4A17 / PID 0x544C       | Rush87-Weld / VID 0x4A17 / PID 0x4A87 |

两块板 PCB 与外壳均不同，固件不通用；共用的只有 8 kHz 主控方案（AT32F405 + CherryUF2 引导 + 1~5 ms 去抖五档）。

## 9.适配外壳

| 产品名称 | 外壳 | 状态 |
| :-- | :-- | :-- |
| RUSH87-TL | Swagkeys Transition Lite | 专用 PCB，不适配其他外壳 |
