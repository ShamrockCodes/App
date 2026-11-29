
//Init
const { app, BrowserWindow, Tray, Menu, globalShortcut, Notification, desktopCapturer, screen, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");
const db = require("./database");




let mainWindow;
let tray;

// load settings
const settingsPath =
    path.join(
        app.getPath("userData"),
        "settings.json"
    );
console.log(
    app.getPath("userData")
);


function createSettingsWindow() {
    const settingsWindow =
        new BrowserWindow({
            width: 500,
            height: 400,
            parent: mainWindow,
            modal: true,

            minimizable: false,
            maximizable: false,
            resizable: false
        });
    settingsWindow.loadFile("settingsWindow.html");
}


function notify(title,body){
   let notification= new Notification({
        title: title,
        body: body,
        actions:  [
      { type: "button", text: "Show Window" },
    { type: "button", text: "Open Settings" }
    ]
    })
    notification.on("action", (event, index) => {
    switch (index) {
        case 0:
            mainWindow.show();
            break;

        case 1:
            createSettingsWindow();
            break;
    }

    });
    notification.show()
}

function shortcutInit(){
    //Shortcuts
        globalShortcut.register(
            "Alt+S",
            () => {
                mainWindow.show();
            });
        globalShortcut.register(
             "Ctrl+Q" , () => {
                mainWindow.destroy();
            }

        );
}














//Menu
const menu = Menu.buildFromTemplate([
    {
        label: "File",
        submenu: [
            {
                label: "Open",
                click: () => {
                    console.log("Open");
                }
            },
            {
                label: "Exit",
                role: "quit"
            }
        ]
    },
    {
        label: "View",
        submenu: [
            {
                role: "reload"
            },
            {
                role: "toggleDevTools"
            }, {
                label: "Settings",
                click: () => {
                    const settingsWindow =
                        new BrowserWindow({
                            width: 500,
                            height: 400
                        });

                    settingsWindow.loadFile("settingsWindow.html");
                }
            }
        ]
    }
]);
Menu.setApplicationMenu(menu);
//Window
function createWindow() {

    mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
    });
    mainWindow.loadFile("index.html");
    // Hide instead of quit
    mainWindow.on("close", (event) => {

        if (!app.isQuiting) {

         notify("ShamApp","Closed to Tray");

            event.preventDefault();

            mainWindow.hide();
        }
    });
}

app.whenReady().then(() => {
    db.prepare(`
    INSERT INTO notifications
    (title, message)
    VALUES (?, ?)
  `).run(
    "Reminder",
    "Check settings"
  );

    //const displays = screen.getAllDisplays();



    createWindow();
    shortcutInit();
    

    const contextMenu = Menu.buildFromTemplate([
        {
            label: "Show Window",
            click: () => {
                mainWindow.show();
            }
        },
        {
            label: "Hide Window",
            click: () => {
                mainWindow.hide();
            }
        },
        {
            type: "separator"
        },
        {
            label: "Open Settings",
            click: () => {
                
                createSettingsWindow();
            }

        },
        {
            label: "Reload",
            click: () => {
                mainWindow.reload();
            }
        },
        {
            type: "separator"
        },
        {
            label: "Quit",
            click: () => {

                app.isQuiting = true;

                app.quit();
            }
        }
    ]);
    //tray
    tray = new Tray(
        path.join(__dirname, "electron", "icon.jpg")
    );
    tray.setToolTip("ShamApp");
    tray.setContextMenu(contextMenu);
    // Double-click tray icon
    tray.on("double-click", () => {

        mainWindow.show();

    });

});







//Ipc Functions
ipcMain.handle("open-settings", () => {

    createSettingsWindow();
    

});