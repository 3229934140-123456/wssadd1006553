import { useState, useMemo } from 'react'
import { useAppStore } from '../store/appStore'
import { TOOTH_POSITIONS, generateReportDraft } from '../constants'
import type { PageType } from '../App'
import './DoctorPage.css'

interface DoctorPageProps {
  onNavigate: (page: PageType, reportId?: string) => void
}

function DoctorPage({ onNavigate }: DoctorPageProps) {
  const { reports, saveReport, clinicInfo } = useAppStore()
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null)
  const [doctorDiagnosis, setDoctorDiagnosis] = useState('')
  const [doctorSuggestions, setDoctorSuggestions] = useState('')
  const [doctorName, setDoctorName] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed'>('pending')

  const filteredReports = useMemo(() => {
    let result = reports
    if (filterStatus === 'pending') {
      result = reports.filter(r => r.status === 'pending_doctor')
    } else if (filterStatus === 'confirmed') {
      result = reports.filter(r => r.status === 'confirmed')
    }
    return result
  }, [reports, filterStatus])

  const selectedReport = useMemo(() => {
    return reports.find(r => r.id === selectedReportId)
  }, [reports, selectedReportId])

  const toothLabelMap = useMemo(() => {
    const map = new Map<string, string>()
    TOOTH_POSITIONS.forEach(t => map.set(t.id, t.label))
    return map
  }, [])

  const handleSelectReport = (report: any) => {
    setSelectedReportId(report.id)
    setDoctorDiagnosis(report.doctorDiagnosis || '')
    setDoctorSuggestions(report.doctorSuggestions || '')
    setDoctorName(report.doctorName || clinicInfo?.doctorName || '')
  }

  const handleConfirm = async () => {
    if (!selectedReport) return
    if (!doctorDiagnosis.trim()) {
      alert('请填写诊断意见')
      return
    }

    await saveReport({
      ...selectedReport,
      doctorDiagnosis,
      doctorSuggestions,
      doctorName,
      status: 'confirmed',
      confirmedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })

    alert('报告已确认')
    setSelectedReportId(null)
    setDoctorDiagnosis('')
    setDoctorSuggestions('')
  }

  const handleSaveDraft = async () => {
    if (!selectedReport) return

    await saveReport({
      ...selectedReport,
      doctorDiagnosis,
      doctorSuggestions,
      doctorName,
      updatedAt: new Date().toISOString()
    })

    alert('已保存修改')
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft': return '草稿'
      case 'pending_doctor': return '待医生确认'
      case 'confirmed': return '已确认'
      default: return status
    }
  }

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'draft': return 'status-draft'
      case 'pending_doctor': return 'status-pending'
      case 'confirmed': return 'status-confirmed'
      default: return ''
    }
  }

  return (
    <div className="doctor-page">
      <header className="page-header">
        <h2>医生确认</h2>
        <p className="subtitle">审核技师提交的报告，填写诊断意见和处理建议</p>
      </header>

      <div className="page-content">
        <div className="report-list-panel">
          <section className="card">
            <div className="filter-tabs">
              <button
                className={`filter-tab ${filterStatus === 'pending' ? 'active' : ''}`}
                onClick={() => setFilterStatus('pending')}
              >
                待确认
                <span className="badge">{reports.filter(r => r.status === 'pending_doctor').length}</span>
              </button>
              <button
                className={`filter-tab ${filterStatus === 'confirmed' ? 'active' : ''}`}
                onClick={() => setFilterStatus('confirmed')}
              >
                已确认
              </button>
              <button
                className={`filter-tab ${filterStatus === 'all' ? 'active' : ''}`}
                onClick={() => setFilterStatus('all')}
              >
                全部
              </button>
            </div>
            <div className="report-list">
              {filteredReports.length === 0 ? (
                <p className="empty-text">暂无报告</p>
              ) : (
                filteredReports.map(report => (
                  <div
                    key={report.id}
                    className={`report-item ${selectedReportId === report.id ? 'selected' : ''} ${report.highlighted ? 'highlighted' : ''}`}
                    onClick={() => handleSelectReport(report)}
                  >
                    <div className="report-item-header">
                      <span className="patient-name">{report.patientName}</span>
                      <span className={`status-badge ${getStatusClass(report.status)}`}>
                        {getStatusText(report.status)}
                      </span>
                    </div>
                    <div className="report-item-info">
                      <span>{report.examType}</span>
                      <span>·</span>
                      <span>{formatDate(report.createdAt)}</span>
                    </div>
                    {report.highlighted && (
                      <div className="highlight-tag">
                        ⚠️ 技师高亮提示
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="report-detail-panel">
          {!selectedReport ? (
            <section className="card empty-state">
              <div className="empty-icon">📋</div>
              <p>请从左侧选择一份报告进行审核</p>
            </section>
          ) : (
            <>
              <section className="card">
                <div className="detail-header">
                  <h3>报告详情</h3>
                  <span className={`status-badge ${getStatusClass(selectedReport.status)}`}>
                    {getStatusText(selectedReport.status)}
                  </span>
                </div>
                <div className="patient-info-row">
                  <div className="info-item">
                    <label>患者姓名</label>
                    <span>{selectedReport.patientName}</span>
                  </div>
                  <div className="info-item">
                    <label>性别</label>
                    <span>{selectedReport.patientGender}</span>
                  </div>
                  <div className="info-item">
                    <label>年龄</label>
                    <span>{selectedReport.patientAge}岁</span>
                  </div>
                  <div className="info-item">
                    <label>检查类型</label>
                    <span>{selectedReport.examType}</span>
                  </div>
                </div>
                <div className="info-item full">
                  <label>检查时间</label>
                  <span>{formatDate(selectedReport.createdAt)}</span>
                </div>
                {selectedReport.technicianName && (
                  <div className="info-item">
                    <label>技师</label>
                    <span>{selectedReport.technicianName}</span>
                  </div>
                )}
              </section>

              <section className="card">
                <h3 className="card-title">影像所见（技师填写）</h3>
                <div className="findings-content">
                  <pre>
                    {generateReportDraft(
                      selectedReport.examType,
                      selectedReport.toothPositions,
                      selectedReport.findings,
                      toothLabelMap
                    )}
                  </pre>
                </div>
                {selectedReport.technicianNotes && (
                  <div className={`technician-notes ${selectedReport.highlighted ? 'highlighted' : ''}`}>
                    <strong>技师备注：</strong>{selectedReport.technicianNotes}
                  </div>
                )}
              </section>

              <section className="card">
                <h3 className="card-title">医生诊断</h3>
                <div className="form-group">
                  <label>诊断意见 *</label>
                  <textarea
                    value={doctorDiagnosis}
                    onChange={(e) => setDoctorDiagnosis(e.target.value)}
                    placeholder="请填写诊断意见，如：慢性根尖周炎、智齿冠周炎等..."
                    className="textarea-input"
                    rows={4}
                    disabled={selectedReport.status === 'confirmed'}
                  />
                </div>
                <div className="form-group">
                  <label>处理建议</label>
                  <textarea
                    value={doctorSuggestions}
                    onChange={(e) => setDoctorSuggestions(e.target.value)}
                    placeholder="请填写处理建议，如：建议根管治疗、建议拔除等..."
                    className="textarea-input"
                    rows={4}
                    disabled={selectedReport.status === 'confirmed'}
                  />
                </div>
                <div className="form-group">
                  <label>医生姓名</label>
                  <input
                    type="text"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    placeholder="请输入医生姓名"
                    className="text-input"
                    disabled={selectedReport.status === 'confirmed'}
                  />
                </div>
              </section>

              {selectedReport.status !== 'confirmed' && (
                <div className="action-buttons">
                  <button className="btn-secondary" onClick={handleSaveDraft}>
                    保存修改
                  </button>
                  <button className="btn-primary" onClick={handleConfirm}>
                    确认报告
                  </button>
                </div>
              )}

              {selectedReport.status === 'confirmed' && (
                <div className="confirmed-info">
                  <p>✅ 报告已确认 · 确认时间：{selectedReport.confirmedAt && formatDate(selectedReport.confirmedAt)}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default DoctorPage
