import { useState, useMemo } from 'react'
import { useAppStore } from '../store/appStore'
import type { PageType } from '../App'
import './ReportListPage.css'

interface ReportListPageProps {
  onNavigate: (page: PageType, reportId?: string) => void
}

function ReportListPage({ onNavigate }: ReportListPageProps) {
  const { reports, deleteReport } = useAppStore()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredReports = useMemo(() => {
    let result = reports
    if (searchKeyword) {
      result = result.filter(r => 
        r.patientName.includes(searchKeyword)
      )
    }
    if (filterStatus !== 'all') {
      result = result.filter(r => r.status === filterStatus)
    }
    return result
  }, [reports, searchKeyword, filterStatus])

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

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('确定要删除这份报告吗？')) {
      await deleteReport(id)
    }
  }

  return (
    <div className="report-list-page">
      <header className="page-header">
        <h2>报告列表</h2>
        <p className="subtitle">查看和管理所有影像检查报告</p>
      </header>

      <section className="card">
        <div className="toolbar">
          <div className="search-box">
            <input
              type="text"
              placeholder="搜索患者姓名..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-box">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="select-input"
            >
              <option value="all">全部状态</option>
              <option value="draft">草稿</option>
              <option value="pending_doctor">待医生确认</option>
              <option value="confirmed">已确认</option>
            </select>
          </div>
        </div>

        <div className="report-table-container">
          <table className="report-table">
            <thead>
              <tr>
                <th>患者姓名</th>
                <th>性别</th>
                <th>年龄</th>
                <th>检查类型</th>
                <th>检查时间</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    暂无报告记录
                  </td>
                </tr>
              ) : (
                filteredReports.map(report => (
                  <tr 
                    key={report.id} 
                    className="report-row"
                    onClick={() => onNavigate('report-detail', report.id)}
                  >
                    <td className="patient-name-cell">
                      {report.highlighted && <span className="highlight-dot">⚠️</span>}
                      {report.patientName}
                    </td>
                    <td>{report.patientGender}</td>
                    <td>{report.patientAge}岁</td>
                    <td>{report.examType}</td>
                    <td>{formatDate(report.createdAt)}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(report.status)}`}>
                        {getStatusText(report.status)}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn-link view-btn"
                        onClick={(e) => { e.stopPropagation(); onNavigate('report-detail', report.id) }}
                      >
                        查看
                      </button>
                      <button 
                        className="btn-link delete-btn"
                        onClick={(e) => handleDelete(report.id, e)}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          共 <strong>{filteredReports.length}</strong> 份报告
        </div>
      </section>
    </div>
  )
}

export default ReportListPage
