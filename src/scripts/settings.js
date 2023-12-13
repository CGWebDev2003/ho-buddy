const settingsButton = document.getElementById("settingsButton");
const closeSettingsButton = document.getElementById("closeSettingsButton");
const settinsPanel = document.getElementById("settingsPanel");

function openSettings() {
    settinsPanel.style.display = "flex";
}

function closeSettings() {
    settinsPanel.style.display = "none";
}

settingsButton.addEventListener("click", openSettings)
closeSettingsButton.addEventListener("click", closeSettings)