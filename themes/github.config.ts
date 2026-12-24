import github from 'texel/themes/github';

export default github.configure({
  colorScheme: 'system',
  lineNumbers: true,
  categoryColors: {
    'GAMES101': '#f34b7d',
    '计算机图形学': '#e34c26',
    '渲染': '#89e051',
    'CG': '#b07219',
    'C++': '#f34b7d',
    'C++ 基础': '#563d7c',
    '元编程': '#a97bff',
    'C 语言基础': '#555555',
    '算法': '#3178c6',
    '汇编': '#6e4c13',
    'Linux': '#3572a5',
    '函数式编程': '#5e5086',
    '工具': '#3572a5',
    'Hexo': '#0e83cd',
  },
  cards: {
    count: 6,
    showCategory: true,
    showReadingTime: true,
  },
  profile: {
    showStatus: true,
    showStats: true,
    username: 'HikariOri',
    timeZone: 'Asia/Shanghai',
    website: 'https://hikariori.github.io/',
  },
  activity: {
    enabled: true,
    showCalendar: true,
  },
});
