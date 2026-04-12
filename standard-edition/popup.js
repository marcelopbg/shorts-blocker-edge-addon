const options = {};
const optionsForm = document.getElementById("optionsForm");

optionsForm.isShortsBlocked.addEventListener("change", (event) => {
    options.isShortsBlocked = event.target.checked;
    if (!event.target.checked) {
        options.isStrictMode = false;
        optionsForm.isStrictMode.checked = false;
    }
    chrome.storage.sync.set({ options });
});

optionsForm.isStrictMode.addEventListener("change", (event) => {
    options.isStrictMode = event.target.checked;
    if (event.target.checked) {
        options.isShortsBlocked = true;
        optionsForm.isShortsBlocked.checked = true;
    }
    chrome.storage.sync.set({ options });
});

chrome.storage.sync.get("options").then(data => {
    Object.assign(options, data.options);
    optionsForm.isShortsBlocked.checked = Boolean(options.isShortsBlocked);
    optionsForm.isStrictMode.checked = Boolean(options.isStrictMode);
})