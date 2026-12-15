import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdSize,
  BannerAdPosition,
  BannerAdPluginEvents
} from '@capacitor-community/admob';

async function startAdMob() {
  if (!Capacitor.isNativePlatform()) return;

  try {
    let consent = await AdMob.requestConsentInfo();

    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      consent = await AdMob.showConsentForm();
    }

    if (!consent.canRequestAds) {
      console.log('AdMob: consent not ready');
      return;
    }

    await AdMob.initialize();

    await AdMob.addListener(
      BannerAdPluginEvents.Loaded,
      () => console.log('AdMob banner loaded')
    );

    await AdMob.addListener(
      BannerAdPluginEvents.FailedToLoad,
      error => console.error('AdMob banner error:', error)
    );

    await AdMob.showBanner({
      adId: 'ca-app-pub-3940256099942544/6300978111',
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: true
    });

  } catch (error) {
    console.error('AdMob initialization error:', error);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startAdMob, { once: true });
} else {
  startAdMob();
}
