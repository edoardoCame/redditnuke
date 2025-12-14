document.getElementById('go-reddit').addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://old.reddit.com/user/me/comments/' });
});

const startBtn = document.getElementById('start');

// Initialize button state
chrome.storage.local.get(['isNuking'], (res) => {
  if (res.isNuking) {
    startBtn.innerText = "STOP NUKE 🛑";
    startBtn.style.background = "#333";
  }
});

startBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (!tab.url.includes("old.reddit.com")) {
    document.getElementById('error-msg').style.display = 'block';
    return;
  }

  // Toggle State
  chrome.storage.local.get(['isNuking'], (res) => {
    if (res.isNuking) {
      // STOP
      chrome.storage.local.set({ isNuking: false });
      startBtn.innerText = "START NUKE";
      startBtn.style.background = "#ff4500";
      // Reload to kill current script
      chrome.tabs.reload(tab.id);
    } else {
      // START
      chrome.storage.local.set({ isNuking: true });
      startBtn.innerText = "STOP NUKE 🛑";
      startBtn.style.background = "#333";
      // Inject immediately
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['nuker.js']
      });
    }
    window.close();
  });
});