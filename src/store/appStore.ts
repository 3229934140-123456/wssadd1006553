import { create } from 'zustand'
import { patientApi, reportApi, clinicApi } from '../services/api'
import type { Patient, Report, ClinicInfo } from '../types'

interface AppState {
  patients: Patient[]
  reports: Report[]
  clinicInfo: ClinicInfo | null
  currentPatient: Patient | null
  currentReport: Report | null
  loading: boolean

  loadPatients: () => Promise<void>
  savePatient: (patient: Partial<Patient>) => Promise<Patient>
  deletePatient: (id: string) => Promise<void>
  setCurrentPatient: (patient: Patient | null) => void

  loadReports: () => Promise<void>
  saveReport: (report: Partial<Report>) => Promise<Report>
  deleteReport: (id: string) => Promise<void>
  setCurrentReport: (report: Report | null) => void

  loadClinicInfo: () => Promise<void>
  saveClinicInfo: (info: ClinicInfo) => Promise<void>

  loadAll: () => Promise<void>
}

export const useAppStore = create<AppState>((set, get) => ({
  patients: [],
  reports: [],
  clinicInfo: null,
  currentPatient: null,
  currentReport: null,
  loading: false,

  loadPatients: async () => {
    set({ loading: true })
    try {
      const patients = await patientApi.getPatients()
      set({ patients })
    } finally {
      set({ loading: false })
    }
  },

  savePatient: async (patient) => {
    const saved = await patientApi.savePatient(patient)
    await get().loadPatients()
    return saved
  },

  deletePatient: async (id) => {
    await patientApi.deletePatient(id)
    await get().loadPatients()
  },

  setCurrentPatient: (patient) => set({ currentPatient: patient }),

  loadReports: async () => {
    set({ loading: true })
    try {
      const reports = await reportApi.getReports()
      set({ reports: reports.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )})
    } finally {
      set({ loading: false })
    }
  },

  saveReport: async (report) => {
    const saved = await reportApi.saveReport(report)
    await get().loadReports()
    return saved
  },

  deleteReport: async (id) => {
    await reportApi.deleteReport(id)
    await get().loadReports()
  },

  setCurrentReport: (report) => set({ currentReport: report }),

  loadClinicInfo: async () => {
    const info = await clinicApi.getClinicInfo()
    set({ clinicInfo: info })
  },

  saveClinicInfo: async (info) => {
    const saved = await clinicApi.saveClinicInfo(info)
    set({ clinicInfo: saved })
  },

  loadAll: async () => {
    set({ loading: true })
    try {
      await Promise.all([
        get().loadPatients(),
        get().loadReports(),
        get().loadClinicInfo()
      ])
    } finally {
      set({ loading: false })
    }
  }
}))
