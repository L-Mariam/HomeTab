const textarea = document.getElementById("urls");
const saveBtn = document.getElementById("save");


chrome.storage.sync.get(["urls", "layout"], data => {
if (data.urls) textarea.value = data.urls.join("\n");
if (data.layout) document.querySelector(`input[value=${data.layout}]`).checked = true;
});


saveBtn.onclick = () => {
const urls = textarea.value.split("\n").map(u => u.trim()).filter(Boolean);
const layout = document.querySelector("input[name=layout]:checked").value;


chrome.storage.sync.set({ urls, layout }, () => {
alert("Saved! Open a new tab to see changes.");
});
};