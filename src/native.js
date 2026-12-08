import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
window.EyeNative = Capacitor.isNativePlatform()
  ? { LN: LocalNotifications, App, buzz: () => Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {}) }
  : null;
