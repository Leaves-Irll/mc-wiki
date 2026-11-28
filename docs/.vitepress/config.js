import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "末世重生 | Apocalypse Reborn",
  description: "Minecraft Fabric废土科技整合包Wiki｜任务攻略｜模组说明｜安装教程｜常见问题",
  base: '/',
  plugins: [],
  themeConfig: {
    logo: '/logo.png',
    nav: [
      { text: '🏠 首页', link: '/' },
      { text: '📥 安装教程', link: '/install' },
      { text: '🔧 模组列表', link: '/mods/' },
      { text: '📖 任务攻略', link: '/quest/' },
      { text: '❓ 常见问题', link: '/faq' }
    ],
    sidebar: {
      '/mods/': [
        {
          text: '🔧 模组文档',
          items: [
            { text: '核心科技模组', link: '/mods/tech' },
            { text: '战斗&副本模组', link: '/mods/combat' },
            { text: '田园休闲模组', link: '/mods/farm' },
            { text: '世界生成&氛围', link: '/mods/world' },
            { text: '性能优化模组', link: '/mods/optimize' },
            { text: 'UI与体验模组', link: '/mods/qol' }
          ]
        }
      ],
      '/quest/': [
        {
          text: '📖主线任务',
          items: [
            { text: '序章 · 觉醒', link: '/quest/prologue' },
            { text: '第一章 · 废墟求生', link: '/quest/ch1' },
            { text: '第二章 · 蒸汽纪元', link: '/quest/ch2' },
            { text: '第三章 · 电力觉醒', link: '/quest/ch3' },
            { text: '第四章 · 自动化帝国', link: '/quest/ch4' },
            { text: '终章 · 末世真相', link: '/quest/ending' }
          ]
        },
        {
          text: '📜支线任务',
          items: [
            { text: '田园牧歌', link: '/quest/side-farm' },
            { text: '矿物大师', link: '/quest/side-mineral' },
            { text: '建筑大师', link: '/quest/side-build' },
            { text: '废土探索者', link: '/quest/side-explore' }
          ]
        },
        {
          text: '👤NPC档案',
          items: [
            { text: '人物总览', link: '/quest/npc' }
          ]
        },
        {
          text: '🏰副本系统',
          items: [
            { text: '副本机制说明', link: '/quest/dungeon-rule' },
            { text: '废弃矿坑', link: '/quest/dungeon‑mine' },
            { text: '地下实验室', link: '/quest/dungeon‑lab' },
            { text: '军事基地', link: '/quest/dungeon‑military' },
            { text: '异能研究所', link: '/quest/dungeon‑psionic' },
            { text: '末世核心【终局】', link: '/quest/dungeon‑final' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Leaves‑Irll/mc‑wiki' }
    ],
    // 页脚信息
    footer: {
      message: "Apocalypse Reborn｜末世重生 Wiki",
      copyright: "© 2026 末世重生整合包项目"
    }
  }
})
