const YOUTUBE_HOSTS = ['www.youtube.com', 'm.youtube.com']
chrome.runtime.onInstalled.addListener(() => {
    const options = { isShortsBlocked: true, isStrictMode: true }
    chrome.storage.sync.set({ options }).then(() => {
    });
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
    processTabChange(tabId);
})

chrome.tabs.onUpdated.addListener((tabId) => {
    processTabChange(tabId);
})
chrome.storage.onChanged.addListener(async () => {
    const { id } = await getCurrentTab();
    processTabChange(id);
});

const isYouTubeUrl = (url) => {
    try {
        const { hostname } = new URL(url);
        return YOUTUBE_HOSTS.includes(hostname);
    } catch {
        return false;
    }
};

const getTabById = async (tabId) => {
    const tabs = await chrome.tabs.query({});
    const tab = tabs.find(v => v.id === tabId);
    return tab;
}

const getCurrentTab = async () => {
    const [tab] = await chrome.tabs.query({ active: true });
    return tab;
}

const removeReels = async (tab) => {
    await chrome.scripting.insertCSS({
        files: ['shorts-blocker.css'],
        target: { tabId: tab.id }
    });
}

const removeReelsStrict = async (tab) => {
    await chrome.scripting.insertCSS({
        files: ['shorts-blocker-strict.css'],
        target: { tabId: tab.id }
    });
}

const UndoRemoveReels = async (tab) => {
    await chrome.scripting.insertCSS({
        files: ['shorts-blocker-remover.css'],
        target: { tabId: tab.id }
    });
}

const UndoRemoveReelsStrict = async (tab) => {
    await chrome.scripting.insertCSS({
        files: ['shorts-blocker-strict-remover.css'],
        target: { tabId: tab.id }
    });
}

const processTabChange = async (tabId) => {
    if (!tabId) return;
    const tab = await getTabById(tabId);
    if (!isYouTubeUrl(tab.url)) return;
    const data = await chrome.storage.sync.get("options");
    const { isShortsBlocked, isStrictMode } = data.options;
    if (isShortsBlocked === true) {
        if (isStrictMode === true) {
            removeReels(tab);
            removeReelsStrict(tab);
        } else {
            UndoRemoveReelsStrict(tab);
            removeReels(tab);
        }
    } else {
        UndoRemoveReels(tab);
        UndoRemoveReelsStrict(tab);
    }
}