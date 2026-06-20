import { useMemo } from 'react'
import { useAppStore } from '../store/appStore'
import { TOOTH_POSITIONS, generateReportDraft } from '../constants'
import { printApi } from '../services/api'
import './ReportDetailPage.css'

interface ReportDetailPageProps {
  reportId: string
  onBack: () => void
}

function ReportDetailPage({ reportId, onBack }: ReportDetailPageProps) {
  const { reports, clinicInfo } = useAppStore()

  const report = useMemo(() => {
    return reports.find(r => r.id === reportId)
  }, [reports, reportId])

  const toothLabelMap = useMemo(() => {
    const map = new Map<string, string>()
    TOOTH_POSITIONS.forEach(t => map.set(t.id, t.label))
    return map
  }, [])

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

  const generateReportHtml = () => {
    if (!report || !clinicInfo) return ''

    const findings = generateReportDraft(
      report.examType,
      report.toothPositions,
      report.findings,
      toothLabelMap
    )

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>口腔影像检查报告</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: "Microsoft YaHei", "SimHei", sans-serif;
      font-size: 14px;
      line-height: 1.8;
      color: #333;
      padding: 40px;
      background: #fff;
    }
    .report-container {
      max-width: 700px;
      margin: 0 auto;
    }
    .report-header {
      text-align: center;
      border-bottom: 2px solid #2c3e50;
      padding-bottom: 20px;
      margin-bottom: 24px;
    }
    .clinic-name {
      font-size: 24px;
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 8px;
    }
    .clinic-info {
      font-size: 12px;
      color: #666;
      line-height: 1.6;
    }
    .report-title {
      font-size: 20px;
      font-weight: bold;
      text-align: center;
      margin: 20px 0;
      color: #2c3e50;
    }
    .patient-info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .patient-info-table td {
      padding: 10px 12px;
      border: 1px solid #ddd;
      font-size: 14px;
    }
    .patient-info-table .label {
      background: #f8f9fa;
      width: 100px;
      font-weight: 500;
      color: #555;
    }
    .section-title {
      font-size: 16px;
      font-weight: bold;
      color: #2c3e50;
      margin: 20px 0 12px 0;
      padding-left: 10px;
      border-left: 4px solid #3498db;
    }
    .content-box {
      background: #fafafa;
      border: 1px solid #e8e8e8;
      border-radius: 4px;
      padding: 16px;
      line-height: 2;
      white-space: pre-wrap;
      min-height: 80px;
    }
    .highlight-note {
      background: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 12px;
      margin: 12px 0;
      color: #856404;
    }
    .signature-section {
      margin-top: 40px;
      display: flex;
      justify-content: space-between;
      padding-top: 30px;
      border-top: 1px dashed #ccc;
    }
    .signature-item {
      text-align: center;
      flex: 1;
    }
    .signature-label {
      font-size: 14px;
      color: #555;
      margin-bottom: 40px;
    }
    .signature-line {
      border-bottom: 1px solid #333;
      width: 150px;
      margin: 0 auto 8px auto;
      height: 40px;
    }
    .report-footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #eee;
      text-align: center;
      font-size: 12px;
      color: #999;
    }
  </style>
</head>
<body>
  <div class="report-container">
    <div class="report-header">
      <div class="clinic-name">${clinicInfo.name}</div>
      <div class="clinic-info">
        地址：${clinicInfo.address}<br>
        电话：${clinicInfo.phone}
      </div>
    </div>
    
    <h1 class="report-title">口腔影像检查报告</h1>
    
    <table class="patient-info-table">
      <tr>
        <td class="label">姓名</td>
        <td>${report.patientName}</td>
        <td class="label">性别</td>
        <td>${report.patientGender}</td>
        <td class="label">年龄</td>
        <td>${report.patientAge}岁</td>
      </tr>
      <tr>
        <td class="label">检查类型</td>
        <td colspan="3">${report.examType}</td>
        <td class="label">检查时间</td>
        <td>${formatDate(report.createdAt)}</td>
      </tr>
      <tr>
        <td class="label">报告编号</td>
        <td colspan="5">${report.id}</td>
      </tr>
    </table>
    
    <div class="section-title">影像所见</div>
    <div class="content-box">${findings}</div>
    
    ${report.technicianNotes ? `
    <div class="highlight-note">
      <strong>技师备注：</strong>${report.technicianNotes}
    </div>
    ` : ''}
    
    ${report.doctorDiagnosis ? `
    <div class="section-title">诊断意见</div>
    <div class="content-box">${report.doctorDiagnosis}</div>
    ` : ''}
    
    ${report.doctorSuggestions ? `
    <div class="section-title">处理建议</div>
    <div class="content-box">${report.doctorSuggestions}</div>
    ` : ''}
    
    <div class="signature-section">
      <div class="signature-item">
        <div class="signature-line">${report.technicianName || ''}</div>
        <div class="signature-label">技师签名</div>
      </div>
      <div class="signature-item">
        <div class="signature-line">${report.doctorName || ''}</div>
        <div class="signature-label">医师签名</div>
      </div>
      <div class="signature-item">
        <div class="signature-line">${report.confirmedAt ? formatDate(report.confirmedAt) : ''}</div>
        <div class="signature-label">确认日期</div>
      </div>
    </div>
    
    <div class="report-footer">
      本报告仅作为临床参考，不作诊断依据
    </div>
  </div>
</body>
</html>
    `
  }

  const handlePrint = () => {
    if (!report) return
    const html = generateReportHtml()
    printApi.printReport(html)
  }

  if (!report) {
    return (
      <div className="report-detail-page">
        <button className="back-btn" onClick={onBack}>← 返回列表</button>
        <div className="card empty-state">
          <p>报告不存在</p>
        </div>
      </div>
    )
  }

  return (
    <div className="report-detail-page">
      <div className="detail-toolbar">
        <button className="back-btn" onClick={onBack}>← 返回列表</button>
        <div className="toolbar-actions">
          <button className="btn-secondary" onClick={onBack}>关闭</button>
          <button className="btn-primary" onClick={handlePrint}>🖨️ 打印报告</button>
        </div>
      </div>

      <div className="report-preview-container">
        <div className="report-paper">
          <div className="report-header">
            <div className="clinic-name">{clinicInfo?.name || '口腔诊所'}</div>
            <div className="clinic-info">
              地址：{clinicInfo?.address || '--'} &nbsp;&nbsp; 电话：{clinicInfo?.phone || '--'}
            </div>
          </div>

          <h1 className="report-title">口腔影像检查报告</h1>

          <table className="patient-info-table">
            <tbody>
              <tr>
                <td className="label">姓名</td>
                <td>{report.patientName}</td>
                <td className="label">性别</td>
                <td>{report.patientGender}</td>
                <td className="label">年龄</td>
                <td>{report.patientAge}岁</td>
              </tr>
              <tr>
                <td className="label">检查类型</td>
                <td colSpan={3}>{report.examType}</td>
                <td className="label">检查时间</td>
                <td>{formatDate(report.createdAt)}</td>
              </tr>
              <tr>
                <td className="label">报告编号</td>
                <td colSpan={5}>{report.id}</td>
              </tr>
            </tbody>
          </table>

          <div className="section-title">影像所见</div>
          <div className="content-box">
            <pre>
              {generateReportDraft(
                report.examType,
                report.toothPositions,
                report.findings,
                toothLabelMap
              )}
            </pre>
          </div>

          {report.technicianNotes && (
            <div className={`highlight-note ${report.highlighted ? 'highlighted' : ''}`}>
              <strong>技师备注：</strong>{report.technicianNotes}
            </div>
          )}

          {report.doctorDiagnosis && (
            <>
              <div className="section-title">诊断意见</div>
              <div className="content-box">{report.doctorDiagnosis}</div>
            </>
          )}

          {report.doctorSuggestions && (
            <>
              <div className="section-title">处理建议</div>
              <div className="content-box">{report.doctorSuggestions}</div>
            </>
          )}

          <div className="signature-section">
            <div className="signature-item">
              <div className="signature-line">{report.technicianName || ''}</div>
              <div className="signature-label">技师签名</div>
            </div>
            <div className="signature-item">
              <div className="signature-line">{report.doctorName || ''}</div>
              <div className="signature-label">医师签名</div>
            </div>
            <div className="signature-item">
              <div className="signature-line">
                {report.confirmedAt ? formatDate(report.confirmedAt) : ''}
              </div>
              <div className="signature-label">确认日期</div>
            </div>
          </div>

          <div className="report-footer">
            本报告仅作为临床参考，不作诊断依据
          </div>
        </div>
      </div>

      <div className="status-bar">
        <span className={`status-badge ${getStatusClass(report.status)}`}>
          {getStatusText(report.status)}
        </span>
      </div>
    </div>
  )
}

export default ReportDetailPage
