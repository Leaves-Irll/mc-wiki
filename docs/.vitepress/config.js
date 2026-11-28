import { defineConfig } from 'vitepress'
// 删掉 mermaid、tabs 的 import

export default defineConfig({
  title: "末日——齿轮盛宴 Wiki",
  description: "整合包教程、模组说明、任务攻略",
  base: '/',
  // plugins 删掉
  themeConfig: {
    logo: '/logo.png',
    nav: [
      { text: '首页', link: '/' },
      { text: '安装教程', link: '/install' },
      { text: '模组列表', link: '/mods/' },
      { text: '任务攻略', link: '/quest/' },
      { text: 'FAQ', link: '/faq' }
    ]
  }
})
