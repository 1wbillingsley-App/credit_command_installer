const CORE_URL = "https://YOUR_LINK_HERE/Core.zip";
const AUTO_URL = "https://YOUR_LINK_HERE/Automation.zip";

function downloadCore() {
  document.getElementById("status").innerText = "Downloading Core System...";
  window.location.href = CORE_URL;
}

function downloadAutomation() {
  document.getElementById("status").innerText = "Downloading Automation System...";
  window.location.href = AUTO_URL;
}
