/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#2563EB';
const tintColorDark = '#8AB4FF';

export const Colors = {
  light: {
    text: '#0f172a',
    background: '#f3f6ff',
    tint: tintColorLight,
    icon: '#1d4ed8',
    tabIconDefault: '#94a3b8',
    tabIconSelected: tintColorLight,
    card: '#ffffff',
    border: '#e5e7eb',
    muted: '#6b7280',
    badge: '#dbeafe',
    success: '#10b981',
    warning: '#f59e0b',
    hero: '#e0f2fe',
    accent: '#f97316',
    secondary: '#06b6d4',
    overlay: 'rgba(37, 99, 235, 0.06)',
  },
  dark: {
    text: '#e5e7eb',
    background: '#0b1624',
    tint: tintColorDark,
    icon: '#8db1ff',
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorDark,
    card: '#12233b',
    border: '#1f2a3b',
    muted: '#94a3b8',
    badge: '#1d2a44',
    success: '#34d399',
    warning: '#fbbf24',
    hero: '#102742',
    accent: '#fb923c',
    secondary: '#0ea5e9',
    overlay: 'rgba(16, 39, 66, 0.6)',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
