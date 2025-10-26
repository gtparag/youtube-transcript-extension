chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "GET_VIDEO_ID") {
    const url = new URL(window.location.href);
    const videoId = url.searchParams.get("v");

    if (videoId) {
      chrome.runtime.sendMessage({ action: "PROCESS_VIDEO", videoId });
    } else {
      alert("No YouTube video detected on this page!");
    }
  }
});
