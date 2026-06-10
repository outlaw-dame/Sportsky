import { useMemo } from 'react';
export type KonstaTheme = 'ios' | 'material';
export function detectApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return true;
  const platform = navigator.platform.toLowerCase();
  const userAgent = navigator.userAgent.toLowerCase();
  return (
    platform.includes('iphone') ||
    platform.includes('ipad') ||
    platform.includes('mac') ||
    userAgent.includes('iphone') ||
    userAgent.includes('ipad') ||
    userAgent.includes('mac os')
  );
}
export function useKonstaThemeClass(): {
  konstaTheme: KonstaTheme;
  konstaClassName: string;
} {
  return useMemo(() => {
    const isApple = detectApplePlatform();
    const konstaTheme: KonstaTheme = isApple ? 'ios' : 'material';
    return {
      konstaTheme,
      konstaClassName: isApple ? 'k-ios' : 'k-material'
    };
  }, []);
}
