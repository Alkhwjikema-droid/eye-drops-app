import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';
window.EyeNative = Capacitor.isNativePlatform() ? { LN: LocalNotifications, App } : null;
