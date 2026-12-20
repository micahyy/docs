# Rush87-Weld

[QQ交流群]

    677654482

## 2.基本参数

| 规格     | 参数        | 备注                                   |
| ------ | --------- | ------------------------------------ |
| 配列     | TKL 全尺寸    | 顶行 F 区为 12 / 13 键双 footprint，见下方说明      |
| 主控     | AT32F405  | LQFP64，STM32F405 兼容脚位                |
| 回报率    | 8 kHz     | USB OTG-HS，bInterval=1               |
| 延迟     | 0.125 ms  |                                      |
| 全键无冲   | 支持        | 驱动「系统功能」页开关，仅 USB 生效                  |
| 灯光     | 无轴灯        | 板载无 WS2812，只有 Caps Lock / Scroll Lock 两颗指示灯 |
| 键盘接口   | Type-C    |                                      |
| 连接模式   | 有线单模      | 无蓝牙 / 2.4G                           |
| 全键可自定义 | 是         | 4 层，改键即存盘                            |
| 驱动识别名  | Rush87-Weld | VID 0x4A17 / PID 0x4A87               |

## 3.快捷键（出厂默认键层）

Fn 有两颗：右 Shift 右侧那颗，以及右下 R Alt 与 R Ctrl 之间那颗，按住生效。

| 快捷键           | 功能            | 备注              |
| ------------- | ------------- | --------------- |
| FN + F1 / F2  | 屏幕亮度减 / 加     | 系统级快捷键          |
| FN + F4       | 打开「我的电脑」      |                 |
| FN + F5       | 媒体选择          |                 |
| FN + F6 / F7 / F8 | 上一曲 / 播放暂停 / 下一曲 |             |
| FN + F10 / F11 / F12 | 静音 / 音量减 / 音量加 |                 |
| FN + 顶行最右列   | 打开计算器         | 13 键配列的 F13 位置  |
| FN + ScrLk    | 进入 Bootloader | 等效驱动里的「进入 BOOT」  |
| FN + ↑ ← ↓ →  | 方向键           | 方向键在两个键层都是原功能   |

默认键层没有灯光快捷键（本板无灯效）。需要更多功能时，可在驱动里把任意空闲键
改成媒体键、系统键或层切换键，改完即存盘。

## 4.F 区两种配列

顶行 F 区在 PCB 上是两套 footprint 交叠的：

- 13 键配列：F1~F13，需在驱动的布局选项里切到「F13」那一档，最右那颗（矩阵 0,13）才会显示出来
- 12 键配列：F1~F12，矩阵 0,9 那颗是它的 F8

一个矩阵点只能承载一个键值，出厂按 13 键配列取值；用 12 键配列时如有个别键不对，
在驱动里直接改键即可，改完存盘。

## 5.驱动

使用在线驱动不需要 JSON 文件：

[cat.micah.vip](https://cat.micah.vip/) （国内服务器，推荐）

[via.micah.vip](https://via.micah.vip/) （国内服务器）

[micahyy.github.io](https://micahyy.github.io/) （海外服务器）

在驱动的「系统功能」页可以直接点：全键无冲开关、恢复出厂设置、进入 Bootloader。

使用官方 VIA 驱动时需下载 JSON 文件（键盘名 Rush87-Weld），并参照 VIA 使用教程：

<a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_weld.json" download>czmao_rush87_weld.json</a>（2026-12-17，7.6 KB）

## 6.刷写与升级

- 数据线插入时按住左上角 `Esc` 键 → 出现 UF2 可移动磁盘，把下表 `czmao_rush87_weld_via_261217.uf2` 直接拖进去
- 或驱动「系统功能」页点「进入 Bootloader」，效果相同
- 空芯片或引导被误擦时，用下表整包 `ba_czmao_rush87_weld_combined_261217.hex` 走烧录器 / SWD
- 升级不会清除已保存的改键和配置；「恢复出厂设置」才会清空

## 7.固件下载

| 文件 | 用途 | 日期 | 大小 |
| :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87Weld/czmao_rush87_weld_via_261217.uf2" download>czmao_rush87_weld_via_261217.uf2</a> | **日常升级（推荐）**：只更新应用、保留引导，拖进 UF2 盘即可 | 2026-12-17 | 52 KB |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87Weld/ba_czmao_rush87_weld_combined_261217.hex" download>ba_czmao_rush87_weld_combined_261217.hex</a> | 整包镜像（引导 + 应用）：空芯片或引导被误擦时用，烧录器 / SWD 烧到 `0x08000000` | 2026-12-17 | 720 KB |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87Weld/czmao_rush87_weld_boot_261217.hex" download>czmao_rush87_weld_boot_261217.hex</a> | 只有 UF2 引导，单独重写引导时才用 | 2026-12-17 | 38 KB |
| <a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_weld.json" download>czmao_rush87_weld.json</a> | VIA 键位定义（键盘名 Rush87-Weld），在线驱动不需要 | 2026-12-17 | 7.6 KB |
