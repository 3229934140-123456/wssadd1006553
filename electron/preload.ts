import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
  getPatients: () => ipcRenderer.invoke('get-patients'),
  savePatient: (patient: any) => ipcRenderer.invoke('save-patient', patient),
  deletePatient: (id: string) => ipcRenderer.invoke('delete-patient', id),

  getReports: () => ipcRenderer.invoke('get-reports'),
  saveReport: (report: any) => ipcRenderer.invoke('save-report', report),
  deleteReport: (id: string) => ipcRenderer.invoke('delete-report', id),

  getClinicInfo: () => ipcRenderer.invoke('get-clinic-info'),
  saveClinicInfo: (info: any) => ipcRenderer.invoke('save-clinic-info', info),

  printReport: (html: string) => ipcRenderer.invoke('print-report', html)
})
