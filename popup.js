document.getElementById("generateBtn").addEventListener("click", async () => {
  document.getElementById("status").innerText = "Processing...";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: "GET_VIDEO_ID" });
});
