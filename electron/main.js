const {
    app,
    BrowserWindow,
    Tray,
    Menu,
    globalShortcut,
    Notification,
    desktopCapturer,
    screen,
    ipcMain
} = require("electron");

app.setName="ShamApp"
let mainWindow;
let tray;

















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
      },{
        label: "Settings",
        click : () => {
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


function createWindow() {
    
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
  

    });

    mainWindow.loadFile("index.html");

    // Hide instead of quit
    mainWindow.on("close", (event) => {

        if (!app.isQuiting) {
            new Notification({
                title: "ShamApp",
                     body: "Closed to tray"
                        }).show();
            event.preventDefault();

            mainWindow.hide();
        }
    });
}

app.whenReady().then(() => {
    const displays = screen.getAllDisplays();


    
    createWindow();
    globalShortcut.register(
        "Alt+S",
        () => {
            mainWindow.show();
        }
    );
    tray = new Tray("./electron/icon.jpg");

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
                const settingsWindow =
                    new BrowserWindow({
                        width: 500,
                        height: 400
                    });

                settingsWindow.loadFile("settingsWindow.html");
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

    tray.setToolTip("ShamApp");
    tray.setContextMenu(contextMenu);

    // Double-click tray icon
    tray.on("double-click", () => {

        mainWindow.show();

    });
});








ipcMain.handle("open-settings", () => {

    const settingsWindow =
        new BrowserWindow({
            width: 500,
            height: 400
        });

    settingsWindow.loadFile("settingsWindow.html");

});