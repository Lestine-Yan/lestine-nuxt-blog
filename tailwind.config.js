/** @type {import('tailwindcss').Config} */
// 颜色值只定义在 app/assets/theme.css，这里仅做语义映射，便于透明度修饰继续生效
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./app/**/*.{js,jsx,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: token('paper'), 2: token('paper-2') },
        ink: {
          DEFAULT: token('ink'),
          body: token('ink-body'),
          secondary: token('ink-secondary'),
          muted: token('ink-muted'),
          placeholder: token('ink-placeholder'),
        },
        accent: {
          DEFAULT: token('accent'),
          ink: token('accent-ink'),
          deep: token('accent-deep'),
          bright: token('accent-bright'),
          soft: token('accent-soft'),
          on: token('accent-on'),
          'on-text': token('accent-on-text'),
        },
        line: { DEFAULT: token('line'), subtle: token('line-subtle') },
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['"ZCOOL KuaiLe"', 'system-ui', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      width: {
        'full-no-scrollbar': 'calc(100dvw - 8px)',
      },
    },
  },
  plugins: [],
}
