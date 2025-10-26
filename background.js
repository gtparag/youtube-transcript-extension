importScripts("jspdf.umd.min.js");

const { jsPDF } = self.jspdf;

chrome.runtime.onMessage.addListener(async (msg, sender) => {
  if (msg.action === "PROCESS_VIDEO") {
    const transcript = await fetchTranscript(msg.videoId);
    if (!transcript || transcript.error) {
      chrome.runtime.sendMessage({ error: "Transcript unavailable" });
      return;
    }

    const pdf = new jsPDF();
    pdf.setFontSize(16);
    pdf.text("YouTube Transcript", 10, 15);

    let y = 25;
    for (const line of transcript) {
      pdf.setFontSize(10);
      pdf.text(`[${Math.round(line.start)}s] ${line.text}`, 10, y);
      y += 7;
      if (y > 270) {
        pdf.addPage();
        y = 20;
      }
    }

    const blob = pdf.output("blob");
    const url = URL.createObjectURL(blob);
    chrome.downloads.download({
      url,
      filename: `transcript_${msg.videoId}.pdf`,
    });
  }
});

async function fetchTranscript(videoId) {
  try {
    const res = await fetch(
      `https://youtubetranscriptapi.vercel.app/api/transcript/${videoId}`
    );
    return await res.json();
  } catch (err) {
    console.error("Error fetching transcript:", err);
    return { error: true };
  }
}
