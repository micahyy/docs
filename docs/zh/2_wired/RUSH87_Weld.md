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
| 去抖     | 1~5 ms 五档可调 | 驱动「控制 > 输入性能」切换，默认 1 ms，切档即存盘 |
| 全键无冲   | 支持        | 驱动「系统功能」页开关，仅 USB 生效                  |
| 灯光     | 无轴灯        | 板载无 WS2812，只有 Caps Lock / Scroll Lock 两颗指示灯 |
| 键盘接口   | Type-C    |                                      |
| 连接模式   | 有线单模      | 无蓝牙 / 2.4G                           |
| 全键可自定义 | 是         | 3 层（Base / Fn / Fn2），改键即存盘              |
| 驱动识别名  | Rush87-Weld | VID 0x4A17 / PID 0x4A87               |

## 3.快捷键（出厂默认键层）

Fn 有两颗：右 Shift 右侧那颗标注“Fn2”，以及右下 R Alt 与 R Ctrl 之间那颗标注“Fn”，按住生效。

| 快捷键           | 功能            | 备注              |
| ------------- | ------------- | --------------- |
| FN + F1 / F2  | 屏幕亮度减 / 加     | 系统级快捷键          |
| FN + F4       | 打开「我的电脑」      |                 |
| FN + F5       | 媒体选择          |                 |
| FN + F6 / F7 / F8 | 上一曲 / 播放暂停 / 下一曲 |             |
| FN + F10 / F11 / F12 | 静音 / 音量减 / 音量加 |                 |
| FN + P        | 播放 / 暂停         | Consumer 页 HID   |
| FN + Backspace | 打开计算器        |                 |
| FN + ←        | 上一曲            |                 |
| FN + →        | 下一曲            |                 |
| FN + ↑        | 音量 +             |                 |
| FN + ↓        | 音量 −             |                 |
| FN + ScrLk    | 进入 Bootloader | 等效驱动里的「进入 BOOT」  |
| FN2 + ESC     | 恢复出厂设置      |                 |
| FN2 + 左 Ctrl   | 进入 Bootloader |                 |
| FN2 + N       | 全键无冲开 / 关   |                 |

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

驱动「控制 > 输入性能」可选去抖 1 / 2 / 3 / 4 / 5 ms：数值越小响应越快，越大越能吸收
触点抖动。按下当帧立即出键，档位只决定之后屏蔽多久，所以调小不会增加首键延迟。
档位存键盘里，拔电重启仍然保持；「恢复出厂设置」回到 1 ms。

使用官方 VIA 驱动时需下载 JSON 文件（键盘名 Rush87-Weld），并参照 VIA 使用教程：

<a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_weld.json" download>czmao_rush87_weld.json</a>（2026-12-22，8.2 KB）

## 6.刷写与升级

- 数据线插入时按住左上角 `Esc` 键 → 出现 UF2 可移动磁盘，把下表 `czmao_rush87_weld_via_20261224-094643.uf2` 直接拖进去
- 或驱动「系统功能」页点「进入 Bootloader」，效果相同
- 升级不会清除已保存的改键和配置；「恢复出厂设置」才会清空

## 7.固件下载

| 文件 | 用途 | 日期 | 大小 |
| :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/RUSH87Weld/czmao_rush87_weld_via_20261224-094643.uf2" download>czmao_rush87_weld_via_20261224-094643.uf2</a> | **日常升级**：只更新应用、保留引导，拖进 UF2 盘即可 | 2026-12-24 | 54 KB |
| <a href="https://docs.micah.vip/downloads/definitions/czmao_rush87_weld.json" download>czmao_rush87_weld.json</a> | VIA 键位定义（键盘名 Rush87-Weld），在线驱动不需要 | 2026-12-22 | 8.2 KB |

旧版 `czmao_rush87_weld_via_20261222-201356.uf2`（2026-12-22）已下架；已刷旧版的用户直接升级到上表新版即可，键位与配置不会丢。

## 8.适配外壳

| 产品名称 | 外壳 | 状态 |
| :-- | :-- | :-- |
| RUSH87-Weld | Seal80 | 已验证 |
