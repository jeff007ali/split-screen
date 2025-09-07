let isOn = false;
let urlToUse = null;

chrome.action.onClicked.addListener(async (tab) => {
    if (tab.url.includes('split.html')) {
        isOn = false;
        const urlObj = new URL(tab.url);
        urlToUse = urlObj.searchParams.get('url');
    }
    else {
        isOn = true;
        urlToUse = tab.url;
    }

    chrome.action.setBadgeText({
        text: isOn ? "ON" : "",
        tabId: tab.id,
    });

    if (isOn) {
        chrome.action.setBadgeBackgroundColor({
            color: "#00b31f",
            tabId: tab.id,
        });
    }

    chrome.tabs.update(tab.id, {
        url: isOn ? `split.html?url=${encodeURIComponent(urlToUse)}` : urlToUse
    });
}); 