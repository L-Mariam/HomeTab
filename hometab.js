const container = document.getElementById("container");
const toolbar = document.getElementById("toolbar");


chrome.storage.sync.get([
"urls",
"layout"
], ({ urls = [], layout = "split" }) => {
if (layout === "toggle") {
urls.forEach((url, index) => {
const btn = document.createElement("button");
btn.textContent = `Page ${index + 1}`;
btn.onclick = () => loadSingle(url);
toolbar.appendChild(btn);
});
if (urls[0]) loadSingle(urls[0]);
} else {
container.style.gridTemplateColumns = `repeat(${urls.length}, 1fr)`;
urls.forEach(url => addIframe(url));
}
});


function addIframe(url) {
const iframe = document.createElement("iframe");
iframe.src = url;
iframe.loading = "lazy";
container.appendChild(iframe);
}


function loadSingle(url) {
container.innerHTML = "";
addIframe(url);
}