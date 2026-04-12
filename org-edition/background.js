const YOUTUBE_HOSTS = ['www.youtube.com', 'm.youtube.com'];

chrome.tabs.onActivated.addListener(({ tabId }) => {
    processTabChange(tabId);
})

chrome.tabs.onUpdated.addListener((tabId) => {
    processTabChange(tabId);
})

const getTabById = async (tabId) => {
    const tabs = await chrome.tabs.query({});
    const tab = tabs.find(v => v.id === tabId);
    return tab;
}

const removeReels = async (tab) => {
    await chrome.scripting.insertCSS({
        files: ['shorts-blocker.css'],
        target: { tabId: tab.id }
    });
}

const SHORTS_PATH_PATTERN = /\/shorts(\/|$)/;

const isYouTubeUrl = (url) => {
    try {
        const { hostname } = new URL(url);
        return YOUTUBE_HOSTS.includes(hostname);
    } catch {
        return false;
    }
};

const processTabChange = async (tabId) => {
    if (!tabId) return;
    const tab = await getTabById(tabId);
    if (!isYouTubeUrl(tab.url)) return;
    const url = new URL(tab.url);
    if (SHORTS_PATH_PATTERN.test(url.pathname)) {
        try {
            await chrome.tabs.goBack(tabId);
        } catch {
            chrome.tabs.update(tabId, { url: `${url.origin}` });
        }
        return;
    }
    removeReels(tab);
}
