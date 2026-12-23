import { defineConfig } from 'texel';
import github from './themes/github.config';

export default defineConfig({
  site: {
    title: 'Lemon',
    subtitle: 'Graphics Programming',
    description:
      'Passionate about games, music, anime, and computer graphics, always exploring where technology meets art.',
    url: 'https://hikariori.github.io',
    base: '/',
    output: 'dist',
    license: 'CC-BY-NC-SA-4.0',
    footer: '© 2023–2026 Lemon · CC BY-NC-SA 4.0',
    profile: {
      name: 'Lemon',
      bio: 'Passionate about games, music, anime, and computer graphics, always exploring where technology meets art.',
      avatar: 'assets/avatar.jpg',
      avatarShape: 'circle',
      stats: true,
      links: [
        { label: 'Compiler Explorer', url: 'https://godbolt.org/' },
        { label: 'C++ Insights', url: 'https://cppinsights.io/' },
        { label: 'Rust Playground', url: 'https://play.rust-lang.org/' },
      ],
      social: [
        { name: 'GitHub', icon: 'github', url: 'https://github.com/HikariOri' },
        { name: 'E-Mail', icon: 'mail', url: 'mailto:2937552332@qq.com' },
        { name: 'WeChat', icon: 'wechat', qrcode: 'assets/wechat-qrcode.jpg' },
      ],
    },
  },
  i18n: {
    defaultLocale: 'zh-CN',
  },
  theme: github,
  reader: {
    colorScheme: 'system',
    code: {
      lineNumbers: true,
      theme: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
    table: {
      style: 'three-line',
    },
  },
  math: {
    renderer: 'mathjax',
    strict: false,
  },
  graph: {
    maxLocalNodes: 300,
  },
});
