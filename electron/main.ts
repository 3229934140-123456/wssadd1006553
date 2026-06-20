import { app, BrowserWindow, ipcMain, dialog } from 'electron'
import path from 'path'
import fs from 'fs'

let mainWindow: BrowserWindow | null = null

const userDataPath = app.getPath('userData')
const dataDir = path.join(userDataPath, 'data')

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

function readJSONFile(filename: string): any[] {
  ensureDataDir()
  const filePath = path.join(dataDir, filename)
  if (!fs.existsSync(filePath)) {
    return []
  }
  try {
    const content = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(content)
  } catch {
    return []
  }
}

function writeJSONFile(filename: string, data: any[]) {
  ensureDataDir()
  const filePath = path.join(dataDir, filename)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 680,
    title: '口腔放射报告系统',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

ipcMain.handle('get-patients', () => {
  return readJSONFile('patients.json')
})

ipcMain.handle('save-patient', (_event, patient) => {
  const patients = readJSONFile('patients.json')
  const existingIndex = patients.findIndex((p: any) => p.id === patient.id)
  if (existingIndex >= 0) {
    patients[existingIndex] = patient
  } else {
    patient.id = Date.now().toString()
    patient.createdAt = new Date().toISOString()
    patients.push(patient)
  }
  writeJSONFile('patients.json', patients)
  return patient
})

ipcMain.handle('delete-patient', (_event, id) => {
  const patients = readJSONFile('patients.json')
  const filtered = patients.filter((p: any) => p.id !== id)
  writeJSONFile('patients.json', filtered)
  return true
})

ipcMain.handle('get-reports', () => {
  return readJSONFile('reports.json')
})

ipcMain.handle('save-report', (_event, report) => {
  const reports = readJSONFile('reports.json')
  const existingIndex = reports.findIndex((r: any) => r.id === report.id)
  if (existingIndex >= 0) {
    reports[existingIndex] = report
  } else {
    report.id = Date.now().toString()
    report.createdAt = new Date().toISOString()
    reports.push(report)
  }
  writeJSONFile('reports.json', reports)
  return report
})

ipcMain.handle('delete-report', (_event, id) => {
  const reports = readJSONFile('reports.json')
  const filtered = reports.filter((r: any) => r.id !== id)
  writeJSONFile('reports.json', filtered)
  return true
})

ipcMain.handle('get-clinic-info', () => {
  const info = readJSONFile('clinic.json')
  if (info.length === 0) {
    return {
      name: '康美口腔诊所',
      address: '北京市朝阳区健康路88号',
      phone: '010-88888888',
      doctorName: '张医生'
    }
  }
  return info[0]
})

ipcMain.handle('save-clinic-info', (_event, clinicInfo) => {
  writeJSONFile('clinic.json', [clinicInfo])
  return clinicInfo
})

ipcMain.handle('print-report', (_event, reportHtml) => {
  const printWindow = new BrowserWindow({
    width: 800,
    height: 1100,
    show: false,
    webPreferences: {
      javascript: true
    }
  })

  printWindow.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(reportHtml))

  printWindow.webContents.on('did-finish-load', () => {
    printWindow.webContents.print({
      silent: false,
      printBackground: true
    }, (success) => {
      if (!success) {
        dialog.showErrorBox('打印失败', '报告打印失败，请重试。')
      }
      printWindow.close()
    })
  })

  return true
})
