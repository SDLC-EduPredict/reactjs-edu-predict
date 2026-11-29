/** The Android app served from public/downloads. Update these when you upload a new APK. */
export const APP_RELEASE = {
  url: '/downloads/edu-predict.apk',
  fileName: 'edu-predict.apk',
  version: '1.0.0',
  sizeLabel: '54.6 MB',
  minAndroid: 'Android 7.0 or later',
} as const;

export type DevicePlatform = 'android' | 'ios' | 'desktop';

export const detectPlatform = (): DevicePlatform => {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
};
