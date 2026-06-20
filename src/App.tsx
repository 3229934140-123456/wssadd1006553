import { useState, useEffect } from 'react'
import { useAppStore } from './store/appStore'
import Layout from './components/Layout'
import TechnicianPage from './pages/TechnicianPage'
import DoctorPage from './pages/DoctorPage'
import ReportListPage from './pages/ReportListPage'
import PatientPage from './pages/PatientPage'
import SettingsPage from './pages/SettingsPage'
import ReportDetailPage from './pages/ReportDetailPage'

export type PageType = 'technician' | 'doctor' | 'reports' | 'patients' | 'settings' | 'report-detail'

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('technician')
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null)
  const loadAll = useAppStore(state => state.loadAll)

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const handleNavigate = (page: PageType, reportId?: string) => {
    setCurrentPage(page)
    if (reportId) {
      setSelectedReportId(reportId)
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'technician':
        return <TechnicianPage onNavigate={handleNavigate} />
      case 'doctor':
        return <DoctorPage onNavigate={handleNavigate} />
      case 'reports':
        return <ReportListPage onNavigate={handleNavigate} />
      case 'patients':
        return <PatientPage />
      case 'settings':
        return <SettingsPage />
      case 'report-detail':
        return (
          <ReportDetailPage 
            reportId={selectedReportId!} 
            onBack={() => handleNavigate('reports')} 
          />
        )
      default:
        return <TechnicianPage onNavigate={handleNavigate} />
    }
  }

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderPage()}
    </Layout>
  )
}

export default App
