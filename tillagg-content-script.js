// Lystring-tillägget: content script som körs på startsidan.
// Förmedlar meddelanden mellan sidan och tilläggets bakgrundsdel (service worker).
// Bakgrundsdelen äger logiken: flikkontroll, export, nedladdning och sökvägar.

window.addEventListener('message', (e) => {
  if (e.source !== window || !e.data || !e.data.fromPage || !e.data.lystring) return;
  chrome.runtime.sendMessage({ from: 'startsida', msg: e.data });
});

// Bakgrundsdelen skickar status hit när något ändras (flik öppnas, inloggning klar, export klar).
chrome.runtime.onMessage.addListener((m) => {
  if (m && m.lystring === 'status') window.postMessage(m, location.origin);
});

/*
  Skiss för bakgrundsdelen (background.js):

  const JOURNAL_URL = 'https://journalen.1177.se/';   // exakt adress till Journalöversikten fylls i
  const KIVRA_URL   = 'https://app.kivra.com/';

  async function status() {
    const tabs = await chrome.tabs.query({});
    const t1177  = tabs.find(t => t.url && t.url.startsWith('https://journalen.1177.se'));
    const tKivra = tabs.find(t => t.url && t.url.startsWith('https://app.kivra.com'));
    return {
      lystring: 'status', version: chrome.runtime.getManifest().version,
      tab1177:  !t1177  ? 'missing' : (await isLoggedIn1177(t1177))   ? 'ready' : 'login',
      tabKivra: !tKivra ? 'missing' : (await isLoggedInKivra(tKivra)) ? 'ready' : 'login',
      exporting, progress,
      lastExport: (await chrome.storage.local.get('lastExport')).lastExport || null
    };
  }

  // open: fokusera befintlig flik eller öppna ny.
  // export: kör befintlig export, spara som "Lystring/…json", hämta full sökväg:
  //   const [item] = await chrome.downloads.search({ id: downloadId });  // item.filename = full sökväg
  //   spara { at, entries, newSinceLast, files: [...], folder } i chrome.storage.local.lastExport
  // Skicka status till startsidans flik vid varje ändring (chrome.tabs.onUpdated, efter export).
*/
