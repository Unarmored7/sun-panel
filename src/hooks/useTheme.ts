import type { GlobalThemeOverrides } from 'naive-ui'
import { computed } from 'vue'

// Naive UI controls read the Usagi design tokens; the site has a single light palette.
export function useTheme() {
  const themeOverrides = computed<GlobalThemeOverrides>(() => {
    const tokens = getComputedStyle(document.documentElement)
    const token = (name: string, fallback: string) => tokens.getPropertyValue(name).trim() || fallback

    return {
      common: {
        primaryColor: token('--usagi-pink-dark', '#B0436B'),
        primaryColorHover: token('--usagi-pink-active', '#8F2D52'),
        primaryColorPressed: token('--usagi-pink-deep', '#9A284E'),
        primaryColorSuppl: token('--usagi-pink-dark', '#B0436B'),
        infoColor: token('--usagi-info-text', '#2D5B88'),
        successColor: token('--usagi-success-text', '#2A6B49'),
        warningColor: token('--usagi-warning-text', '#8A5214'),
        errorColor: token('--usagi-danger-text', '#A62E46'),
        bodyColor: token('--usagi-bg-base', '#FAF2E6'),
        cardColor: token('--usagi-bg-card', '#FFFFFF'),
        modalColor: token('--usagi-bg-card', '#FFFFFF'),
        popoverColor: token('--usagi-bg-alt', '#FFFDF9'),
        textColorBase: token('--usagi-text-main', '#3A3131'),
        textColor1: token('--usagi-text-main', '#3A3131'),
        textColor2: token('--usagi-text-secondary', '#574B46'),
        textColor3: token('--usagi-text-muted', '#73655E'),
        borderColor: token('--usagi-brown-border', '#E3D8C8'),
        borderRadius: token('--usagi-radius-md', '6px'),
        fontFamily: token('--usagi-font-body', 'sans-serif'),
        lineHeight: '1.7',
      },
      Card: { borderRadius: token('--usagi-radius-lg', '10px') },
      Button: { borderRadiusMedium: token('--usagi-radius-md', '6px') },
    }
  })

  return { themeOverrides }
}
