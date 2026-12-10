# left64（65% · 64 键）

CZMAO left64（a35）· 65% 配列 64 键 · STM32F103 · 有线单模 · QMK + VIA 在线驱动 · 全板 RGB（UF2 拖拽刷机）

## 1. 产品速览

- 65% 配列，64 键（含独立方向键 + 右侧 Del/上键）
- 有线单模，Type-C 接口
- MCU：STM32F103（APM32F103 兼容），自带 **uf2boot** 引导，刷机像 U 盘拖文件一样简单
- 板载 WS2812 RGB 灯珠，PWM 驱动（B13）
- QMK + VIA 在线驱动（cat 驱动 / 菜籽猫版 VIA 都支持，无需本地装软件）
- 默认全键无冲（force NKRO）/ 1K 回报率 / 无电池

**USB 设备 ID**：`0x7F89:0x4A35`（cat / VIA 靠这组 ID 识别板子）

## 2. 开关与指示

- 接线位置：Type-C（套餐及 PCB 不含数据线，需自备）
- 灯效引导：上电时 RGB 会跑一遍 红→绿→蓝 自检，属正常现象
- 进入刷机模式：推荐在驱动「功能」页点 **进入 Bootloader**（见 §3、§5），电脑上会弹出 **`UF2BOOT`** U 盘
- 模式切换：*不适用（单模有线）*

## 3. 快捷键（出厂三层键位）

`Fn` 为底排「右 Alt 与左方向键之间」那颗键。**按住 Fn 进入第 1 功能层**；在第 1 层里再按「右 Alt 位置」那颗键（`MO(2)`）**临时进第 2 灯光 / 系统层**，全部松手回默认层。所有键位都可在驱动里自由改。

### 第 1 层（按住 Fn）

| 物理位置 | 键值 | 说明 |
| -------------- | --------------- | --------------------------------- |
| 上排 1–0 / - = / Backspace | Esc · F1–F12 · Del | F 区 + 删除 |
| Q | `↑` | 上方向键 |
| A / S / D | `←` / `↓` / `→` | 左 / 下 / 右方向键 |
| P / `[` / `]` | 播放·暂停 / 音量 − / 音量 + | 多媒体 |
| `,` / `.` | 上一曲 / 下一曲 | 多媒体 |
| 左 Win | `GU_TOGG` | Win 键锁定开 / 关 |
| 左 Alt | `QK_LOCK` | 按键锁定 |
| 右 Alt | `MO(2)` | 进入第 2 灯光 / 系统层（按住） |

### 第 2 层（按住 Fn + 右 Alt）

| 物理位置 | 键值 | 说明 |
| -------------- | --------------- | --------------------------------- |
| Esc | `EE_CLR` | 恢复出厂设置（清空键位 / 宏） |
| Caps | `CL_TOGG` | 控制 / Caps Lock 切换 |
| 左 Shift | `RM_TOGG` | 开启 / 关闭 RGB 灯 |
| Z | `RM_NEXT` | 切换下一个 RGB 灯效（47 项循环） |
| S / D / F / G | `RM_HUEU` / `RM_SATU` / `RM_VALU` / `RM_SPDU` | 色相 + / 饱和 + / 亮度 + / 速度 + |
| X / C / V / B | `RM_HUED` / `RM_SATD` / `RM_VALD` / `RM_SPDD` | 色相 − / 饱和 − / 亮度 − / 速度 − |
| N | `NK_TOGG` | 全键无冲 NKRO / 6KRO 切换 |
| 左 Ctrl | `CG_TOGG` | Ctrl / Caps 交换切换 |
| 左 Alt | `QK_BOOT` | 进入 Bootloader（弹 `UF2BOOT` U 盘） |

- 第 1 层亮起时，`Fn` 那颗键的灯珠会点亮作提示；`Caps Lock` 点亮时其下两颗灯珠变白。
- 驱动「功能」菜单另提供三个动作，比键盘组合更省事：**恢复出厂设置**、**全键无冲 NKRO 开 / 关**、**进入 Bootloader**。

## 4. 灯效

- 默认灯效：Cycle Up/Down（`cycle_up_down`），RGB 默认开启
- 灯效数量：**48 项**（All Off + 47 个动态效果），与 DS22 R6 / DS17 R6 共用同一份表。其中 Jellybean Raindrops、Pixel Rain、Pixel Flow、Digital Rain 四项不吃颜色，网页驱动里选中它们时不再显示颜色控件
- 最大亮度：固件侧限 160（约 63%），可在驱动里再调
- 自定义入口：
  - **cat 驱动（推荐，无需 JSON）**：[cat.micah.vip](https://cat.micah.vip/) —— 菜籽猫自研网页驱动，连上即识别，并会检测固件版本、提示有新固件可升级
  - 菜籽猫版 VIA（无需 JSON）：[via.micah.vip](https://via.micah.vip/)（国内） / [micahyy.github.io](https://micahyy.github.io/)（海外），与 cat 读同一套键位定义

## 5. 固件升级 *（UF2 拖拽，无需 QMK Toolbox）*

**刷法（.uf2）：**

1. 进入刷机模式：在驱动「功能」页点 **进入 Bootloader**（或用键盘：按住 Fn + 右 Alt 进第 2 层，再按第 2 层「左 Alt 位置」的 `QK_BOOT`）；
2. 电脑上出现 **`UF2BOOT`** U 盘；
3. 把下表 `.uf2` **拖进 `UF2BOOT` U 盘**，写入完自动重启，无需其它操作。

刷错或中途没反应都不会变砖：重新执行第 1 步，再拖一次正确的文件即可。

### 固件下载

| 文件 | 用途 | 刷法 | 日期 | 大小 |
| :-- | :-- | :-- | :-- | :-- |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_via_261210_v102.uf2" download>czmao_a35_left64_via_261210_v102.uf2</a> | **日常升级（推荐）**：只更新应用，保留引导 | 拖进 `UF2BOOT` U 盘 | 2026-12-10 | 96 KB |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_combined_261210_v102.uf2" download>czmao_a35_left64_combined_261210_v102.uf2</a> | 整包镜像（16KB 引导 + 应用）：引导被误擦时用 | 拖进 `UF2BOOT` U 盘 | 2026-12-10 | 256 KB |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_combined_261210_v102.bin" download>czmao_a35_left64_combined_261210_v102.bin</a> | 同一份整包的原始镜像 | **ST-Link / SWD** 烧到 `0x08000000` | 2026-12-10 | 128 KB |
| <a href="https://docs.micah.vip/downloads/firmware/LEFT64/czmao_a35_left64_combined_261210_v102.hex" download>czmao_a35_left64_combined_261210_v102.hex</a> | 同一份整包的 Intel HEX 形式 | 吃 HEX 的烧录器 / SWD | 2026-12-10 | 360 KB |

### 2026-12-10（固件 1.0.2）改了什么

- **换成厂商出厂三层键位**：主层（左上 Esc）+ Fn 功能层（F1–F12 / 多媒体 / 方向键 / Win 锁）+ 灯光·系统层（RGB 各项调节、NKRO、恢复出厂、进入 Bootloader），详见 §3。
- **RGB 键码适配新版 QMK**：出厂文件里的旧 `RGB_*` 键码全部改用本仓库新版命名 `RM_TOGG / RM_NEXT / RM_HUEU.. / RM_SPDD`，编译零告警。
- **新增灯珠状态指示**：`Caps Lock` 点亮其下两颗灯珠（LED 28/29），处于 Fn 第 1 层时点亮 `Fn` 键灯珠（LED 65）。
- **VIA「功能」菜单与 B13 上电复位照旧保留**：恢复出厂 / NKRO / 进入 Bootloader 三个按钮、驱动识别、灯珠上电时序都不受影响。
- **固件版本号 1.0.1 → 1.0.2**：cat 驱动会据此提示升级。

### 2026-12-10（固件 1.0.1）改了什么

- **补齐可编译固件**：left64 之前只有半成品（缺 keymap 与板级文件），本版按 DS22 R6 同款脚手架补齐，产出可用 `.uf2`。
- **灯效表与 DS22 / DS17 R6 统一**：启用 47 项动态效果（All Off 之外），关掉 Alphas Mods、Gradient Up/Down、Gradient Left/Right 三项在此配列上看不出变化的效果。
- **修好灯效编号错位**：网页驱动下拉按固件枚举重建为 48 项，逐项对得上，不再「选 A 亮 B」。
- **修好配列**：VIA 定义按 5×14、64 键重建，此前定义里 matrix 串畸形导致部分键位点不到。
- **恢复出厂自动重连**：清 EEPROM 后键盘自行断开再连上，网页驱动无需手动刷新。
- **不动存储布局**：未开启宏数量扩展，老用户已存的键位不会失效。

## 6. 恢复出厂设置后会发生什么

在第 2 层按 `EE_CLR`（Esc 位），或在 VIA/cat 驱动「功能」页点「恢复出厂设置」，键盘会：清掉所有自定义键位 → 从 USB 断开约半秒 → 重新连上电脑。浏览器里的驱动页面会自动重新连接，**不用手动刷新网页**。

## 7. 注意事项

- 数据线：套餐及 PCB 不含 Type-C 数据线，需自备
- 65% 配列：右侧 `Del` 与 `↑` 共用上下两格，具体以 PCB 丝印 / 驱动预览为准
- 刷 `.uf2` 前请确认弹出的是 `UF2BOOT` U 盘；若没有弹出，说明引导不同，请用整包 `.bin` 经 SWD 烧录
- 灯效偏暗：固件把最大亮度限到 160，可在驱动里调 RGB Val 提升

## 8. 故障排查

| 症状 | 可能原因 | 处理 |
|---|---|---|
| 拖 `.uf2` 没反应 / 不进系统 | 未真正进入 Bootloader | 驱动点「进入 Bootloader」（或 Fn + 右 Alt 进第 2 层后按 `QK_BOOT`），确认出现 `UF2BOOT` U 盘后再拖 |
| 灯不亮 | RGB 被关（`RM_TOGG`）或亮度为 0 | Fn + 右 Alt 进第 2 层按左 Shift 位开灯；驱动里调高亮度 |
| 驱动里选某灯效亮的却是另一种 | 用了旧定义 / 旧固件 | 升级到 1.0.2（2026-12-10）固件，定义已同步 cat / via |

## 9. 规格表

| 规格 | 参数 | 备注 |
| :------- | :------ | :------ |
| 配列 | 65% · 64 键 | 5 行 × 14 列矩阵 |
| 连接模式 | 有线单模 | Type-C |
| MCU | STM32F103（APM32F103 兼容） | 128KB Flash |
| 引导 | uf2boot | 拖 `.uf2` 即刷 |
| RGB | 板载 WS2812 | PWM 驱动，B13 |
| 灯效 | 48 项（All Off + 47） | 与 DS22 / DS17 R6 同表 |
| 回报率 | 1K Hz | |
| 全键无冲 | 支持（默认 force NKRO） | 可在驱动「功能」页切回 6KRO |
| 固件平台 | QMK | |
| 改键驱动 | VIA（在线网页版） | cat.micah.vip / via.micah.vip |
| USB ID | `0x7F89:0x4A35` | |
| 设备版本 | 1.0.2 | 2026-12-10 |
| 源代码开源 | 是 | github-micahyy / gitee-菜籽猫 |
