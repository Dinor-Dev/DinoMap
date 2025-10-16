const {app, BrowserWindow, Menu, shell} = require("electron");

const creatWindow = () =>{
    const window = new BrowserWindow({
        width: 600,
        height: 400
    })
    window.loadFile("public/view/index.html")
    Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

app.whenReady().then(()=>{ creatWindow()})



const template = [
    {
        label: "file",
        submenu:
        [
            {
                label: "New File"
            },

            {
                label: "Open File"
            },
            {
                type: "separator"
            },
            
            {
                label: "Save File"
            },
            {
                label: "Import"
            },
            {
                label: "Export"
            },
            {
                type: "separator"
            },
            {
                label: "Exit",
                click: ()=> app.quit()
            }
            
            
            
            
            
        ]
    },
    {
        label: "About",
        submenu: [
        {
            label: ""
        },
        {
            type: "separator"
        },
        {
            label: "Jordan Martins - Dev",
            click: ()=> shell.openExternal("http://google.com")
        },
        {
            type: "separator"
        },
        {
                label: ""
        }
            
    ]
    }
]