
const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {

    const win = new BrowserWindow({
        width: 1600,
        height: 1000,
        autoHideMenuBar: true,
        title: "INCIDENT 2412",
        icon: path.join(__dirname, "assets", "icon.ico"),

        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    win.loadFile("index.html");
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

