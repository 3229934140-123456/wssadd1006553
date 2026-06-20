import type { Patient, Report, ClinicInfo } from '../types'
import { samplePatients, sampleReports, sampleClinicInfo } from '../constants/sampleData'

const isElectron = typeof window !== 'undefined' && (window as any).api

const STORAGE_KEYS = {
  patients: 'dental_patients',
  reports: 'dental_reports',
  clinic: 'dental_clinic',
  initialized: 'dental_initialized'
}

const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultValue
  } catch {
    return defaultValue
  }
}

const saveToStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data))
}

const ensureSampleData = () => {
  if (isElectron) return
  const initialized = localStorage.getItem(STORAGE_KEYS.initialized)
  if (!initialized) {
    saveToStorage(STORAGE_KEYS.patients, samplePatients)
    saveToStorage(STORAGE_KEYS.reports, sampleReports)
    saveToStorage(STORAGE_KEYS.clinic, sampleClinicInfo)
    localStorage.setItem(STORAGE_KEYS.initialized, 'true')
  }
}

export const patientApi = {
  async getPatients(): Promise<Patient[]> {
    if (isElectron) {
      return (window as any).api.getPatients()
    }
    ensureSampleData()
    return getFromStorage<Patient[]>(STORAGE_KEYS.patients, [])
  },

  async savePatient(patient: Partial<Patient>): Promise<Patient> {
    if (isElectron) {
      return (window as any).api.savePatient(patient)
    }
    ensureSampleData()
    const patients = getFromStorage<Patient[]>(STORAGE_KEYS.patients, [])
    if (patient.id) {
      const index = patients.findIndex(p => p.id === patient.id)
      if (index >= 0) {
        patients[index] = { ...patients[index], ...patient } as Patient
      } else {
        patients.push(patient as Patient)
      }
      saveToStorage(STORAGE_KEYS.patients, patients)
      return patient as Patient
    } else {
      const newPatient: Patient = {
        ...patient,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      } as Patient
      patients.push(newPatient)
      saveToStorage(STORAGE_KEYS.patients, patients)
      return newPatient
    }
  },

  async deletePatient(id: string): Promise<boolean> {
    if (isElectron) {
      return (window as any).api.deletePatient(id)
    }
    ensureSampleData()
    const patients = getFromStorage<Patient[]>(STORAGE_KEYS.patients, [])
    const filtered = patients.filter(p => p.id !== id)
    saveToStorage(STORAGE_KEYS.patients, filtered)
    return true
  }
}

export const reportApi = {
  async getReports(): Promise<Report[]> {
    if (isElectron) {
      return (window as any).api.getReports()
    }
    ensureSampleData()
    return getFromStorage<Report[]>(STORAGE_KEYS.reports, [])
  },

  async saveReport(report: Partial<Report>): Promise<Report> {
    if (isElectron) {
      return (window as any).api.saveReport(report)
    }
    ensureSampleData()
    const reports = getFromStorage<Report[]>(STORAGE_KEYS.reports, [])
    if (report.id) {
      const index = reports.findIndex(r => r.id === report.id)
      if (index >= 0) {
        reports[index] = { ...reports[index], ...report, updatedAt: new Date().toISOString() } as Report
      } else {
        reports.push(report as Report)
      }
      saveToStorage(STORAGE_KEYS.reports, reports)
      return report as Report
    } else {
      const newReport: Report = {
        ...report,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      } as Report
      reports.push(newReport)
      saveToStorage(STORAGE_KEYS.reports, reports)
      return newReport
    }
  },

  async deleteReport(id: string): Promise<boolean> {
    if (isElectron) {
      return (window as any).api.deleteReport(id)
    }
    ensureSampleData()
    const reports = getFromStorage<Report[]>(STORAGE_KEYS.reports, [])
    const filtered = reports.filter(r => r.id !== id)
    saveToStorage(STORAGE_KEYS.reports, filtered)
    return true
  }
}

export const clinicApi = {
  async getClinicInfo(): Promise<ClinicInfo> {
    if (isElectron) {
      return (window as any).api.getClinicInfo()
    }
    ensureSampleData()
    const info = getFromStorage<ClinicInfo | null>(STORAGE_KEYS.clinic, null)
    return info || sampleClinicInfo
  },

  async saveClinicInfo(info: ClinicInfo): Promise<ClinicInfo> {
    if (isElectron) {
      return (window as any).api.saveClinicInfo(info)
    }
    ensureSampleData()
    saveToStorage(STORAGE_KEYS.clinic, info)
    return info
  }
}

export const printApi = {
  async printReport(html: string): Promise<boolean> {
    if (isElectron) {
      return (window as any).api.printReport(html)
    }
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(html)
      printWindow.document.close()
      printWindow.focus()
      setTimeout(() => printWindow.print(), 500)
      return true
    }
    return false
  }
}

export const resetSampleData = () => {
  if (isElectron) return
  localStorage.removeItem(STORAGE_KEYS.initialized)
  localStorage.removeItem(STORAGE_KEYS.patients)
  localStorage.removeItem(STORAGE_KEYS.reports)
  localStorage.removeItem(STORAGE_KEYS.clinic)
}
