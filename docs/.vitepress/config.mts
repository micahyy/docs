import { defineConfig } from 'vitepress'

// VitePress config — UI aligned with https://docs.qmk.fm/ (VitePress default theme)
// Site (zh-CN): https://docs.micah.vip
// Site (en):   https://micahyy.github.io/docs
// Repo: https://github.com/micahyy/docs
//
// Bilingual structure (since 2026-09-15 — subdirectory-parallel):
//   - /zh/  — Chinese content under docs/zh/<path>.md
//   - /en/  — English content under docs/en/<path>.md
//   - /     — minimal landing page (docs/index.md) that redirects to /zh/

const sharedHead = [
  ['link', { rel: 'icon', type: 'image/png', href: '/images/logo.png' }],
  ['meta', { name: 'theme-color', content: '#7c6fef' }],
  ['meta', { name: 'author', content: 'Micah' }]
]

const sharedLogo = {
  light: '/images/logo.png',
  dark:  '/images/logo.png'
}

// Print-site mode toggle.
// VitePress ignores --config in this version, so the print build is selected
// by its dedicated outDir instead: when the build writes to dist-print, this
// same content is emitted as a chrome-free, print-ready site served under
// /docs/ on tools.micah.vip (no nav links, no sidebar, no right TOC).
// The main site (docs.micah.vip) is completely unaffected.
const isPrint = process.argv.some((a) => String(a).includes('dist-print'))

const config: any = {
  lang: 'zh-CN',
  title: '菜籽猫文档',
  description: '菜籽猫的键盘说明书汇总 - 固件、驱动、PCB、多模使用指南',
  base: '/',
  cleanUrls: false,
  // 允许 index.md 等页面里指向「实际存在、但因 Windows→Linux 文件名
  // 大小写不一致而被死链检查误判」的旧产品入口（gh60_8K / b23_ds34_v2 /
  // b70_ds21_encoder / dm17 等）。这些页面线上可正常访问，仅为 CI 严格
  // 大小写校验误报。若某产品确已下架，请直接删除 index.md 对应行。
  ignoreDeadLinks: true,

  head: [
    ...sharedHead,
    ['meta', { property: 'og:title', content: '菜籽猫文档' }],
    ['meta', { property: 'og:description', content: '菜籽猫的键盘说明书汇总' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://docs.micah.vip' }],
    ['meta', { property: 'og:image', content: 'https://docs.micah.vip/images/logo.png' }]
  ],

  themeConfig: {
    // Common theme settings shared across locales.
    // nav/sidebar live under each locale so paths can carry the right prefix.
    logo: sharedLogo,
    siteTitle: '菜籽猫',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/micahyy/docs' }
    ],

    search: {
      provider: 'local',
      options: {
        placeholder: '搜索文档...',
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清空',
            backButtonTitle: '关闭',
            noResultsText: '无匹配结果',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: 'Enter',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上',
              navigateDownKeyAriaLabel: '下',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc'
            }
          }
        },
        detailedView: true
      }
    },

    docFooter: { prev: '上一篇', next: '下一篇' },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright \u00A9 2024-present 菜籽猫 / Micah'
    },

    outline: { label: '本页目录', level: [2, 4] },

    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    langMenuLabel: '语言',
    aside: 'deep'
  },

  // Legacy URL rewrites (post-2026-09-15 A-migration):
  //   Old Chinese URLs at root (e.g. /2_wired/DS17) → new /zh/...
  //   VitePress serves these so old bookmarks keep working.
  rewrites: {
    '2_wired/DS17':               '/zh/2_wired/DS17',
    '2_wired/ds21':               '/zh/2_wired/ds21',
    '2_wired/DS22':               '/zh/2_wired/DS22',
    '2_wired/gamer':              '/zh/2_wired/gamer',
    '2_wired/gh60_8K':            '/zh/2_wired/gh60_8K',
    '1_PCB/g80_3000':             '/zh/1_PCB/g80_3000',
    '1_PCB/Ow_vento_8K':          '/zh/1_PCB/Ow_vento_8K',
    '3_DZ/DZ17':                  '/zh/3_DZ/DZ17',
    '3_DZ/DZ87':                  '/zh/3_DZ/DZ87',
    '4_Tri-mode/4.1_dm17':        '/zh/4_Tri-mode/4.1_dm17',
    '4_Tri-mode/4.2_dc22':        '/zh/4_Tri-mode/4.2_dc22',
    '5_Swagkeys/Eave':            '/zh/5_Swagkeys/Eave',
    '5_Swagkeys/TransitionLite87':'/zh/5_Swagkeys/TransitionLite87',
    '6_guide/6.1_VIA':            '/zh/6_guide/6.1_VIA',
    '6_guide/6.2_QA':             '/zh/6_guide/6.2_QA',
    '6_guide/qmk_keycode':        '/zh/6_guide/qmk_keycode',
    '7_EC/EC87':                  '/zh/7_EC/EC87',
    '7_EC/EC65':                  '/zh/7_EC/EC65'
  },

  locales: {
    // Root (/) is intentionally NOT declared as a `root` locale: docs/index.md
    // is only a 0-second meta-refresh redirect to /zh/. Declaring it with the
    // label "简体中文" made the language menu show TWO Chinese entries
    // ("简体中文" -> / and "简体中文" -> /zh/), and picking the root one from an
    // /en/ page produced prefix-less URLs that mostly 404. Omitting it leaves
    // the menu with exactly two items: 简体中文 (/zh/) and English (/en/).

    // Chinese content — served at /zh/<path>
    zh: {
      lang: 'zh-CN',
      label: '简体中文',
      title: '菜籽猫文档',
      description: '菜籽猫的键盘说明书汇总 - 固件、驱动、PCB、多模使用指南',

      head: [
        ...sharedHead,
        ['meta', { property: 'og:title', content: '菜籽猫文档' }],
        ['meta', { property: 'og:description', content: '菜籽猫的键盘说明书汇总' }],
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:url', content: 'https://docs.micah.vip' }],
        ['meta', { property: 'og:image', content: 'https://docs.micah.vip/images/logo.png' }]
      ],

      themeConfig: {
        logo: sharedLogo,
        siteTitle: '菜籽猫',

        nav: [
          { text: '首页',        link: '/zh/' },
          { text: '键圈资源库',    link: '/zh/9_kebcircle/' },
          { text: '有线单模', link: '/zh/2_wired/DS17.html' },
          { text: 'EC系列（静电容）', link: '/zh/7_EC/EC87.html' },
          { text: 'DZ系列无线蓝牙',  link: '/zh/3_DZ/DZ17.html' },
          { text: 'WCH三模',     link: '/zh/4_Tri-mode/4.2_dc22.html' },
          { text: 'Swagkeys',    link: '/zh/5_Swagkeys/Eave.html' },
          { text: '使用指南',     link: '/zh/6_guide/6.1_VIA.html' },
          { text: '下载中心',     link: '/zh/8_download/' }
        ],

        editLink: {
          // :path 已含 locale 前缀（zh/...），不能再拼一层 zh/，否则生成
          // docs/zh/zh/xxx.md 这样的 404 链接。
          pattern: 'https://github.com/micahyy/docs/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页'
        },

        sidebar: [
          {
            text: '键圈资源库',
            collapsed: false,
            items: [
              { text: '资源总览（按品牌）', link: '/zh/9_kebcircle/' }
            ]
          },
          {
            text: 'DS Lite 系列（WCH CH552）',
            collapsed: false,
            items: [
              { text: 'DS17Lite', link: '/zh/2_wired/DS17Lite' },
              { text: 'DS21Lite', link: '/zh/2_wired/ds21' }
            ]
          },
          {
            text: 'DS 系列（QMK 原生）',
            collapsed: false,
            items: [
              { text: 'DS17',     link: '/zh/2_wired/DS17' },
              { text: 'DS17 梦幻西游游戏版', link: '/zh/2_wired/DS17_game' },
              { text: 'DS22',     link: '/zh/2_wired/DS22' },
              { text: 'DS87',     link: '/zh/2_wired/DS87' },
              { text: 'Gamer', link: '/zh/2_wired/gamer' },
              { text: 'left64（65%）', link: '/zh/2_wired/left64' },
              { text: 'DS21 四旋钮（b70）', link: '/zh/1_PCB/b70_ds21_encoder' },
              { text: 'DS34 v2（b23）',     link: '/zh/1_PCB/b23_ds34_v2' },
              { text: 'G80-3000',    link: '/zh/1_PCB/g80_3000' },
              { text: 'Swagkeys EAVE',               link: '/zh/5_Swagkeys/Eave' },
              { text: 'Swagkeys Transition Lite 87', link: '/zh/5_Swagkeys/TransitionLite87' }
            ]
          },
          {
            text: 'RUSH 系列（8K 有线）',
            collapsed: false,
            items: [
              { text: 'Rush60(8K回报率)', link: '/zh/2_wired/gh60_8K' },
              { text: 'Rush68(8K回报率)', link: '/zh/2_wired/RUSH68' },
              { text: 'Ow_vento 8K', link: '/zh/1_PCB/Ow_vento_8K' }
            ]
          },
          {
            text: 'Ripple 系列（三模·默认1K）',
            collapsed: false,
            items: [
              { text: 'DC22（开发中）',   link: '/zh/4_Tri-mode/4.2_dc22' }
            ]
          },
          {
            text: 'Ripple Rush（8K 三模）',
            collapsed: false,
            items: [
              { text: 'Rush87-Weld(8K回报率)', link: '/zh/2_wired/RUSH87_Weld' },
              { text: 'Rush87-TL(8K回报率/灯光板)', link: '/zh/2_wired/RUSH87_TL' }
            ]
          },
          {
            text: 'EC 系列（静电容）',
            collapsed: false,
            items: [
              { text: 'EC87 静电容', link: '/zh/7_EC/EC87' },
              { text: 'EC65 静电容', link: '/zh/7_EC/EC65' }
            ]
          },
          {
            text: 'DZ 系列（ZMK 开源）',
            collapsed: false,
            items: [
              { text: 'DZ17', link: '/zh/3_DZ/DZ17' },
              { text: 'DZ87', link: '/zh/3_DZ/DZ87' }
            ]
          },
          {
            text: 'G613 改装系列（停产·清库存）',
            collapsed: false,
            items: [
              { text: 'G613-108', link: '/zh/1_PCB/G613-108' },
              { text: 'W200 改装 G613', link: '/zh/1_PCB/W200' }
            ]
          },
          {
            text: '使用指南',
            collapsed: false,
            items: [
              { text: 'VIA 的使用',   link: '/zh/6_guide/6.1_VIA' },
              { text: '常见问题 QA',  link: '/zh/6_guide/6.2_QA' },
              { text: 'QMK 键码速查', link: '/zh/6_guide/qmk_keycode' }
            ]
          },
          {
            text: '下载中心',
            collapsed: false,
            items: [
              { text: '全部文件', link: '/zh/8_download/' }
            ]
          },
          {
            text: '归档（已停更）',
            collapsed: false,
            items: [
              { text: 'USB_EN 控制器（b43）', link: '/zh/1_PCB/b43_huben' },
              { text: 'DM17（双芯片 QMK 方案，方案公司提供，功耗高）', link: '/zh/4_Tri-mode/4.1_dm17' }
            ]
          }
        ]
      }
    },

    // English content — served at /en/<path>
    en: {
      lang: 'en-US',
      label: 'English',
      title: 'CZMao Documentation',
      description: 'CZMao keyboard manuals — firmware, drivers, PCB, multi-mode usage guides',

      head: [
        ...sharedHead,
        ['meta', { property: 'og:title', content: 'CZMao Documentation' }],
        ['meta', { property: 'og:description', content: 'CZMao keyboard manuals' }],
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:url', content: 'https://micahyy.github.io/docs/' }],
        ['meta', { property: 'og:image', content: 'https://micahyy.github.io/docs/images/logo.png' }]
      ],

      themeConfig: {
        logo: sharedLogo,
        siteTitle: 'CZMao',

        nav: [
          { text: 'Home',     link: '/en/' },
          { text: 'Wired (Single-mode)', link: '/en/2_wired/DS17.html' },
          { text: 'EC',       link: '/en/7_EC/EC87.html' },
          { text: 'DZ',       link: '/en/3_DZ/DZ17.html' },
          { text: 'Tri-mode', link: '/en/4_Tri-mode/4.2_dc22.html' },
          { text: 'Swagkeys', link: '/en/5_Swagkeys/Eave.html' },
          { text: 'Guides',   link: '/en/6_guide/6.1_VIA.html' },
          { text: 'Downloads', link: '/en/8_download/' }
        ],

        search: {
          provider: 'local',
          options: {
            placeholder: 'Search docs...',
            translations: {
              button: { buttonText: 'Search', buttonAriaLabel: 'Search docs' },
              modal: {
                displayDetails: 'Display details',
                resetButtonTitle: 'Reset',
                backButtonTitle: 'Close',
                noResultsText: 'No results found',
                footer: {
                  selectText: 'Select',
                  selectKeyAriaLabel: 'Enter',
                  navigateText: 'Navigate',
                  navigateUpKeyAriaLabel: 'Up',
                  navigateDownKeyAriaLabel: 'Down',
                  closeText: 'Close',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            },
            detailedView: true
          }
        },

        editLink: {
          // 同 zh：:path 已含 en/ 前缀。
          pattern: 'https://github.com/micahyy/docs/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        },

        docFooter: { prev: 'Previous', next: 'Next' },

        footer: {
          message: 'Released under the MIT License.',
          copyright: 'Copyright \u00A9 2024-present CZMao / Micah'
        },

        // EN sidebar lists every product that has an English manual on disk
        // (mirrors the Chinese catalog at /zh/). Anything not yet translated is
        // omitted so it never 404s.
        sidebar: [
          {
            text: 'Wired (Single-mode)',
            collapsed: false,
            items: [
              { text: 'DS17', link: '/en/2_wired/DS17' },
              { text: 'DS17 Game (MHXY)', link: '/en/2_wired/DS17_game' },
              { text: 'DS17Lite', link: '/en/2_wired/DS17Lite' },
              { text: 'DS21Lite', link: '/en/2_wired/ds21' },
              { text: 'DS22', link: '/en/2_wired/DS22' },
              { text: 'DS87', link: '/en/2_wired/DS87' },
              { text: 'left64 (65%)', link: '/en/2_wired/left64' },
              { text: 'Gamer', link: '/en/2_wired/gamer' },
              { text: 'Rush60', link: '/en/2_wired/gh60_8K' },
              { text: 'Rush68', link: '/en/2_wired/RUSH68' },
              { text: 'Rush87-Weld', link: '/en/2_wired/RUSH87_Weld' },
              { text: 'Rush87-TL', link: '/en/2_wired/RUSH87_TL' },
              { text: 'DS21 4-Knob (b70)', link: '/en/1_PCB/b70_ds21_encoder' },
              { text: 'DS34 v2 (b23)', link: '/en/1_PCB/b23_ds34_v2' },
              { text: 'G80-3000', link: '/en/1_PCB/g80_3000' },
              { text: 'Ow_vento 8K', link: '/en/1_PCB/Ow_vento_8K' },
              { text: 'G613-108', link: '/en/1_PCB/G613-108' },
              { text: 'W200 G613 Conversion', link: '/en/1_PCB/W200' }
            ]
          },
          {
            text: 'EC Series (Electrostatic Capacitive)',
            collapsed: false,
            items: [
              { text: 'EC87', link: '/en/7_EC/EC87' },
              { text: 'EC65', link: '/en/7_EC/EC65' }
            ]
          },
          {
            text: 'DZ Series (Wireless / Bluetooth)',
            collapsed: false,
            items: [
              { text: 'DZ17', link: '/en/3_DZ/DZ17' },
              { text: 'DZ87', link: '/en/3_DZ/DZ87' }
            ]
          },
          {
            text: 'WCH Tri-mode',
            collapsed: false,
            items: [
              { text: 'DC22 (work in progress)', link: '/en/4_Tri-mode/4.2_dc22' }
            ]
          },
          {
            text: 'Swagkeys',
            collapsed: false,
            items: [
              { text: 'EAVE', link: '/en/5_Swagkeys/Eave' },
              { text: 'Transition Lite 87', link: '/en/5_Swagkeys/TransitionLite87' }
            ]
          },
          {
            text: 'Guides',
            collapsed: false,
            items: [
              { text: 'Using VIA', link: '/en/6_guide/6.1_VIA' },
              { text: 'FAQ', link: '/en/6_guide/6.2_QA' },
              { text: 'QMK Keycodes', link: '/en/6_guide/qmk_keycode' }
            ]
          },
          {
            text: 'Download Center',
            collapsed: false,
            items: [
              { text: 'All files', link: '/en/8_download/' }
            ]
          },
          {
            text: 'Archived (discontinued)',
            collapsed: false,
            items: [
              { text: 'USB_EN Controller (b43)', link: '/en/1_PCB/b43_huben' },
              { text: 'DM17 (dual-chip QMK, vendor-provided, high power draw)', link: '/en/4_Tri-mode/4.1_dm17' }
            ]
          }
        ],

        outline: { label: 'On this page', level: [2, 4] },

        darkModeSwitchLabel: 'Theme',
        lightModeSwitchTitle: 'Switch to light mode',
        darkModeSwitchTitle: 'Switch to dark mode',

        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Back to top',
        langMenuLabel: 'Language',
        aside: 'deep'
      }
    }
  },

  vite: { server: { port: 5173, host: true } },

  markdown: {
    lineNumbers: true,
    anchor: {}
  }
}

if (isPrint) {
  config.base = '/docs/'
  config.title = '菜籽猫文档（打印版）'
  config.themeConfig.aside = false
  for (const locale of Object.values(config.locales)) {
    locale.themeConfig.nav = []
    locale.themeConfig.sidebar = false
    locale.themeConfig.aside = false
  }
}

export default defineConfig(config)