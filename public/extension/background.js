chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "verifyImage",
    title: "Verify Image with TrueMark",
    contexts: ["image"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "verifyImage") {
    const targetUrl = "http://localhost:3000/dashboard?scanUrl=" + encodeURIComponent(info.srcUrl);
    chrome.tabs.create({ url: targetUrl });
  }
});
