import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdSize,
  BannerAdPosition,
  BannerAdPluginEvents
} from '@capacitor-community/admob';

let started = false;

async function startAdMob() {
  if (started || !Capacitor.isNativePlatform()) return;
  started = true;

  try {
    let consent = await AdMob.requestConsentInfo();

    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      consent = await AdMob.showConsentForm();
    }

    if (!consent.canRequestAds) {
      console.warn('AdMob: consent does not allow ad requests yet.');
      return;
    }

    await AdMob.initialize();

    await AdMob.addListener(
      BannerAdPluginEvents.Loaded,
      () => console.log('Sureya AdMob banner loaded.')
    );

    await AdMob.addListener(
      BannerAdPluginEvents.FailedToLoad,
      error => console.error('Sureya AdMob banner failed:', error)
    );

    await AdMob.showBanner({
      adId: 'ca-app-pub-3940256099942544/6300978111',
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: true
    });

    console.log('Sureya AdMob banner request sent.');
  } catch (error) {
    console.error('Sureya AdMob startup failed:', error);
    started = false;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startAdMob, { once: true });
} else {
  startAdMob();
}
