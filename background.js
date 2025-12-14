// Listen for page updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.includes("old.reddit.com")) {
    
    // Check if we are in Nuke Mode
    chrome.storage.local.get(['isNuking'], (result) => {
      if (result.isNuking) {
        console.log("Nuke Mode Active: Injecting script...");
        chrome.scripting.executeScript({
          target: { tabId: tabId },
          files: ['nuker.js']
        });
      }
    });
  }
});
