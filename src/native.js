import { Capacitor, SystemBars } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Clipboard } from '@capacitor/clipboard';
window.EyeNative = Capacitor.isNativePlatform()
  ? {
      LN: LocalNotifications,
      App,
      buzz: () => Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {}),
      readClip: async () => (await Clipboard.read()).value || '',
      writeClip: (string) => Clipboard.write({ string }),
      setBars: (style) => SystemBars.setStyle({ style }).catch(() => {}),
    }
  : null;
