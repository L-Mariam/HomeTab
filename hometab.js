const URLs = [
"https://mail.google.com",
"https://www.notion.so",
"https://github.com"
];


// Helper: open tabs in a new window and tile them
async function openSplit(count) {
const win = await chrome.windows.create({ url: URLs.slice(0, count), focused: true });


// Optional: group tabs
const tabIds = win.tabs.map(t => t.id);
const groupId = await chrome.tabs.group({ tabIds });
chrome.tabGroups.update(groupId, { title: "Workspace", color: "blue" });


// Resize window for visual split feel
chrome.windows.update(win.id, {
state: "normal",
width: Math.floor(screen.availWidth * 0.95),
height: Math.floor(screen.availHeight * 0.95)
});
}


// Buttons
document.getElementById("split2").onclick = () => openSplit(2);
document.getElementById("split3").onclick = () => openSplit(3);