import { useState, useEffect } from 'react'
import { useAppStore } from '../store/appStore'
import './SettingsPage.css'

function SettingsPage() {
  const { clinicInfo, saveClinicInfo } = useAppStore()
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    doctorName: ''
  })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (clinicInfo) {
      setFormData({
        name: clinicInfo.name || '',
        address: clinicInfo.address || '',
        phone: clinicInfo.phone || '',
        doctorName: clinicInfo.doctorName || ''
      })
    }
  }, [clinicInfo])

  const handleSave = async () => {
    await saveClinicInfo(formData)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-page">
      <header className="page-header">
        <h2>系统设置</h2>
        <p className="subtitle">配置诊所信息，用于报告抬头显示</p>
      </header>

      <section className="card">
        <h3 className="card-title">诊所信息</h3>
        
        <div className="form-group">
          <label>诊所名称</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="text-input"
            placeholder="请输入诊所名称"
          />
        </div>

        <div className="form-group">
          <label>诊所地址</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="text-input"
            placeholder="请输入诊所地址"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>联系电话</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="text-input"
              placeholder="请输入联系电话"
            />
          </div>
          <div className="form-group">
            <label>默认医生姓名</label>
            <input
              type="text"
              value={formData.doctorName}
              onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
              className="text-input"
              placeholder="请输入默认医生姓名"
            />
          </div>
        </div>

        <div className="form-actions">
          <button className="btn-primary" onClick={handleSave}>
            保存设置
          </button>
          {saved && <span className="save-success">✓ 已保存</span>}
        </div>
      </section>

      <section className="card">
        <h3 className="card-title">关于系统</h3>
        <div className="about-info">
          <div className="about-item">
            <label>系统名称</label>
            <span>口腔放射报告系统</span>
          </div>
          <div className="about-item">
            <label>版本号</label>
            <span>v1.0.0</span>
          </div>
          <div className="about-item">
            <label>功能说明</label>
            <div className="feature-list">
              <p>• 影像检查登记：快速录入患者信息和检查类型</p>
              <p>• 模板化报告：勾选常见所见自动生成报告初稿</p>
              <p>• 医生确认：流转审核，补充诊断意见和处理建议</p>
              <p>• 报告打印：带诊所抬头和签名区的规范报告</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
