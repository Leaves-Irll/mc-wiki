import { defineConfig } from 'vitepress'
import { mermaidPlugin } from 'vitepress-plugin-mermaid'
import { tabsPlugin } from 'vitepress-plugin-tabs'

export default defineConfig({
  title: "你的整合包名称 Wiki",
  description: "MC整合包教程、模组说明、任务攻略",
  base: '/',
  plugins: [
    mermaidPlugin(),
    tabsPlugin()
  ],
  themeConfig: {
    logo: '/logo.png', // 把logo.png丢进docs/public
    nav: [
      { text: '首页', link: '/' },
      { text: '安装教程', link: '/install' },
      { text: '模组列表', link: '/mods/' },
      { text: '任务攻略', link: '/quest/' },
      { text: 'FAQ', link: '/faq' }
    ],
    sidebar: {
      '/mods/': [
        {
          text: '模组文档',
          items: [
            { text: '模组示例', link: '/mods/demo' }
          ]
        }
      ],
      '/quest/': [
        {
          text: '任务章节',
          items: [
            { text: '第一章', link: '/quest/ch1' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Leaves-Irll/mc-wiki' }
    ]
  }
})
