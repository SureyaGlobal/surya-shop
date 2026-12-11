import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdSize,
  BannerAdPosition,
  BannerAdPluginEvents
} from '@capacitor-community/admob';

let started = false;
let statusBox;

function setStatus(message) {
  console.log('[Sureya AdMob]', message);

  if (!statusBox && document.body) {
    statusBox = document.createElement('div');
    statusBox.id = 'sureya-admob-status';
    statusBox.style.cssText = `
      position:fixed;
      top:8px;
      left:8px;
      right:8px;
      z-index:2147483647;
      padding:10px;
      background:#102b50;
      color:white;
      font:13px Arial,sans-serif;
      border-radius:7px;
      text-align:center;
      overflow-wrap:anywhere;
    `;
    document.body.appendChild(statusBox);
  }

  if (statusBox) statusBox.textContent = message;
}

async function startAdMob() {
  if (started) return;
  started = true;

  setStatus('AdMob: JavaScript loaded');

  if (!Capacitor.isNativePlatform()) {
    setStatus('AdMob: Native Android platform not detected');
    return;
  }

  try {
    setStatus('AdMob: Checking consent...');

    let consent = await AdMob.requestConsentInfo();

    setStatus(
      'AdMob: Consent status=' + consent.status +
      ', canRequestAds=' + consent.canRequestAds
    );

    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      setStatus('AdMob: Showing consent form...');
      consent = await AdMob.showConsentForm();
    }

    if (!consent.canRequestAds) {
      setStatus('AdMob: Ads blocked by consent settings');
      return;
    }

    setStatus('AdMob: Initializing Google Mobile Ads...');
    await AdMob.initialize();

    await AdMob.addListener(
      BannerAdPluginEvents.Loaded,
      () => setStatus('AdMob: TEST BANNER LOADED')
    );

    await AdMob.addListener(
      BannerAdPluginEvents.FailedToLoad,
      error => setStatus(
        'AdMob banner error: ' + JSON.stringify(error)
      )
    );

    setStatus('AdMob: Requesting Google TEST banner...');

    await AdMob.showBanner({
      adId: 'ca-app-pub-3940256099942544/6300978111',
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: true
    });

    setStatus('AdMob: Banner request sent. Waiting for response...');
  } catch (error) {
    setStatus(
      'AdMob ERROR: ' +
      (error?.message || String(error))
    );
    started = false;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startAdMob, {
    once: true
  });
} else {
  startAdMob();
}
