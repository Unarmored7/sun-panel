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
        placeholderColor: token('--usagi-text-muted', '#73655E'),
        borderRadius: token('--usagi-radius-md', '6px'),
        fontFamily: token('--usagi-font-body', 'sans-serif'),
        lineHeight: '1.7',
      },
      Card: { borderRadius: token('--usagi-radius-lg', '10px') },
      // Primary buttons follow the site-wide rule: sakura #FFB7CE + cocoa text #3A3131 (7.76:1), same as bbs/blog.
      Button: {
        borderRadiusMedium: token('--usagi-radius-md', '6px'),
        colorPrimary: token('--usagi-pink-primary', '#FFB7CE'),
        colorHoverPrimary: token('--usagi-pink-hover', '#F28BB6'),
        colorPressedPrimary: token('--usagi-pink-hover', '#F28BB6'),
        colorFocusPrimary: token('--usagi-pink-hover', '#F28BB6'),
        textColorPrimary: token('--usagi-text-main', '#3A3131'),
        textColorHoverPrimary: token('--usagi-text-main', '#3A3131'),
        textColorPressedPrimary: token('--usagi-text-main', '#3A3131'),
        textColorFocusPrimary: token('--usagi-text-main', '#3A3131'),
        borderPrimary: '1px solid transparent',
        borderHoverPrimary: '1px solid transparent',
        borderPressedPrimary: '1px solid transparent',
        borderFocusPrimary: `1px solid ${token('--usagi-pink-dark', '#B0436B')}`,
        fontWeight: '600',
      },
    }
  })

  return { themeOverrides }
}
