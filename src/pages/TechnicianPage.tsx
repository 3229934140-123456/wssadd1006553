import { useState, useMemo, useEffect } from 'react'
import { useAppStore } from '../store/appStore'
import { EXAM_TYPES, TOOTH_POSITIONS, FINDING_ITEMS, generateReportDraft } from '../constants'
import type { ExamType, SelectedFinding } from '../types'
import type { PageType } from '../App'
import './TechnicianPage.css'

interface TechnicianPageProps {
  onNavigate: (page: PageType, reportId?: string) => void
}

function TechnicianPage({ onNavigate }: TechnicianPageProps) {
  const { patients, saveReport, clinicInfo } = useAppStore()
  
  const [selectedPatientId, setSelectedPatientId] = useState('')
  const [examType, setExamType] = useState<ExamType>('全景片')
  const [selectedTeeth, setSelectedTeeth] = useState<string[]>([])
  const [findings, setFindings] = useState<SelectedFinding[]>([])
  const [technicianNotes, setTechnicianNotes] = useState('')
  const [highlighted, setHighlighted] = useState(false)
  const [technicianName, setTechnicianName] = useState('')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [showPatientModal, setShowPatientModal] = useState(false)
  const [newPatient, setNewPatient] = useState<{ name: string; gender: '男' | '女'; age: number; phone: string }>({ 
    name: '', 
    gender: '男', 
    age: 30, 
    phone: '' 
  })
  const { savePatient } = useAppStore()

  const filteredPatients = useMemo(() => {
    if (!searchKeyword) return patients
    return patients.filter(p => 
      p.name.includes(searchKeyword) || 
      p.phone?.includes(searchKeyword)
    )
  }, [patients, searchKeyword])

  const selectedPatient = useMemo(() => {
    return patients.find(p => p.id === selectedPatientId)
  }, [patients, selectedPatientId])

  const toothLabelMap = useMemo(() => {
    const map = new Map<string, string>()
    TOOTH_POSITIONS.forEach(t => map.set(t.id, t.label))
    return map
  }, [])

  const reportDraft = useMemo(() => {
    return generateReportDraft(examType, selectedTeeth, findings, toothLabelMap)
  }, [examType, selectedTeeth, findings, toothLabelMap])

  const toggleTooth = (toothId: string) => {
    setSelectedTeeth(prev => 
      prev.includes(toothId)
        ? prev.filter(id => id !== toothId)
        : [...prev, toothId]
    )
  }

  const toggleFinding = (findingId: string) => {
    setFindings(prev => {
      const exists = prev.find(f => f.findingId === findingId)
      if (exists) {
        return prev.filter(f => f.findingId !== findingId)
      }
      return [...prev, { findingId, toothPositions: [...selectedTeeth] }]
    })
  }

  const updateFinding = (findingId: string, updates: Partial<SelectedFinding>) => {
    setFindings(prev => 
      prev.map(f => f.findingId === findingId ? { ...f, ...updates } : f)
    )
  }

  const handleSubmit = async () => {
    if (!selectedPatientId) {
      alert('请选择患者')
      return
    }
    if (!selectedPatient) return

    const report = {
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      patientGender: selectedPatient.gender,
      patientAge: selectedPatient.age,
      examType,
      toothPositions: selectedTeeth,
      findings,
      technicianNotes,
      highlighted,
      technicianName,
      status: 'pending_doctor' as const,
      updatedAt: new Date().toISOString()
    }

    const saved = await saveReport(report)
    alert('报告已提交，等待医生确认')
    onNavigate('doctor', saved.id)
  }

  const handleAddPatient = async () => {
    if (!newPatient.name.trim()) {
      alert('请输入患者姓名')
      return
    }
    const saved = await savePatient(newPatient)
    setSelectedPatientId(saved.id)
    setShowPatientModal(false)
    setNewPatient({ name: '', gender: '男', age: 30, phone: '' })
  }

  const selectAllTeeth = () => {
    setSelectedTeeth(TOOTH_POSITIONS.map(t => t.id))
  }

  const clearAllTeeth = () => {
    setSelectedTeeth([])
  }

  const getQuadrantTeeth = (quadrant: number) => {
    return TOOTH_POSITIONS.filter(t => t.quadrant === quadrant)
  }

  return (
    <div className="technician-page">
      <header className="page-header">
        <h2>影像检查登记 · 技师录入</h2>
        <p className="subtitle">选择患者、检查类型和牙位，勾选常见所见生成报告初稿</p>
      </header>

      <div className="page-content">
        <div className="left-panel">
          <section className="card">
            <h3 className="card-title">患者信息</h3>
            <div className="patient-search">
              <input
                type="text"
                placeholder="搜索患者姓名或电话..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="search-input"
              />
              <button className="btn-primary" onClick={() => setShowPatientModal(true)}>
                + 新增患者
              </button>
            </div>
            <div className="patient-list">
              {filteredPatients.length === 0 ? (
                <p className="empty-text">暂无患者，请先新增</p>
              ) : (
                filteredPatients.map(patient => (
                  <div
                    key={patient.id}
                    className={`patient-item ${selectedPatientId === patient.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPatientId(patient.id)}
                  >
                    <span className="patient-name">{patient.name}</span>
                    <span className="patient-info">
                      {patient.gender} · {patient.age}岁
                    </span>
                  </div>
                ))
              )}
            </div>
            {selectedPatient && (
              <div className="selected-patient-info">
                <strong>已选：</strong>{selectedPatient.name} ({selectedPatient.gender}，{selectedPatient.age}岁)
              </div>
            )}
          </section>

          <section className="card">
            <h3 className="card-title">检查信息</h3>
            <div className="form-group">
              <label>检查类型</label>
              <div className="exam-type-grid">
                {EXAM_TYPES.map(type => (
                  <button
                    key={type}
                    className={`exam-type-btn ${examType === type ? 'active' : ''}`}
                    onClick={() => setExamType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>技师姓名</label>
              <input
                type="text"
                value={technicianName}
                onChange={(e) => setTechnicianName(e.target.value)}
                placeholder="请输入技师姓名"
                className="text-input"
              />
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h3 className="card-title">牙位选择</h3>
              <div className="card-actions">
                <button className="btn-link" onClick={selectAllTeeth}>全选</button>
                <button className="btn-link" onClick={clearAllTeeth}>清空</button>
              </div>
            </div>
            <div className="tooth-chart">
              {[1, 2, 4, 3].map(quadrant => (
                <div key={quadrant} className={`quadrant quadrant-${quadrant}`}>
                  <div className="quadrant-label">象限 {quadrant}</div>
                  <div className="tooth-row">
                    {getQuadrantTeeth(quadrant).map(tooth => (
                      <button
                        key={tooth.id}
                        className={`tooth-btn ${selectedTeeth.includes(tooth.id) ? 'selected' : ''}`}
                        onClick={() => toggleTooth(tooth.id)}
                        title={tooth.label}
                      >
                        {tooth.id}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="selected-teeth-count">
              已选 <strong>{selectedTeeth.length}</strong> 颗牙
            </div>
          </section>
        </div>

        <div className="right-panel">
          <section className="card">
            <h3 className="card-title">常见所见</h3>
            <p className="hint">勾选后会自动应用到所选牙位，可单独调整</p>
            <div className="findings-grid">
              {FINDING_ITEMS.map(finding => {
                const isSelected = findings.some(f => f.findingId === finding.id)
                const findingData = findings.find(f => f.findingId === finding.id)
                return (
                  <div key={finding.id} className={`finding-item ${isSelected ? 'selected' : ''}`}>
                    <label className="finding-checkbox">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFinding(finding.id)}
                      />
                      <span>{finding.label}</span>
                    </label>
                    {isSelected && (
                      <div className="finding-detail">
                        <select
                          value={findingData?.severity || ''}
                          onChange={(e) => updateFinding(finding.id, { severity: e.target.value })}
                          className="select-input"
                        >
                          <option value="">选择程度/类型</option>
                          {finding.id === 'impaction' && (
                            <>
                              <option value="垂直阻生">垂直阻生</option>
                              <option value="水平阻生">水平阻生</option>
                              <option value="近中阻生">近中阻生</option>
                              <option value="远中阻生">远中阻生</option>
                            </>
                          )}
                          {finding.id === 'bone_resorption' && (
                            <>
                              <option value="轻度吸收">轻度吸收</option>
                              <option value="中度吸收">中度吸收</option>
                              <option value="重度吸收">重度吸收</option>
                            </>
                          )}
                          {finding.id === 'root_shadow' && (
                            <>
                              <option value="根尖周阴影">根尖周阴影</option>
                              <option value="根尖周低密度影">根尖周低密度影</option>
                              <option value="根尖肉芽肿">根尖肉芽肿</option>
                              <option value="根尖囊肿">根尖囊肿</option>
                            </>
                          )}
                          {finding.id === 'caries' && (
                            <>
                              <option value="浅龋">浅龋</option>
                              <option value="中龋">中龋</option>
                              <option value="深龋">深龋</option>
                            </>
                          )}
                        </select>
                        <input
                          type="text"
                          placeholder="补充描述..."
                          value={findingData?.notes || ''}
                          onChange={(e) => updateFinding(finding.id, { notes: e.target.value })}
                          className="text-input small"
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>

          <section className="card">
            <h3 className="card-title">技师备注</h3>
            <textarea
              value={technicianNotes}
              onChange={(e) => setTechnicianNotes(e.target.value)}
              placeholder="特殊情况说明，如患者不配合、影像质量问题等..."
              className="textarea-input"
              rows={4}
            />
            <label className="highlight-checkbox">
              <input
                type="checkbox"
                checked={highlighted}
                onChange={(e) => setHighlighted(e.target.checked)}
              />
              <span>高亮提示医生重点查看</span>
            </label>
          </section>
        </div>

        <div className="preview-panel">
          <section className="card">
            <h3 className="card-title">报告预览</h3>
            <div className="report-preview">
              <pre>{reportDraft}</pre>
              {technicianNotes && (
                <div className={`technician-notes ${highlighted ? 'highlighted' : ''}`}>
                  <strong>技师备注：</strong>{technicianNotes}
                </div>
              )}
            </div>
            <div className="submit-section">
              <button className="btn-primary large" onClick={handleSubmit}>
                提交医生确认
              </button>
            </div>
          </section>
        </div>
      </div>

      {showPatientModal && (
        <div className="modal-overlay" onClick={() => setShowPatientModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>新增患者</h3>
            <div className="form-group">
              <label>姓名 *</label>
              <input
                type="text"
                value={newPatient.name}
                onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                className="text-input"
                placeholder="请输入患者姓名"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>性别</label>
                <select
                  value={newPatient.gender}
                  onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value as '男' | '女' })}
                  className="select-input"
                >
                  <option value="男">男</option>
                  <option value="女">女</option>
                </select>
              </div>
              <div className="form-group">
                <label>年龄</label>
                <input
                  type="number"
                  value={newPatient.age}
                  onChange={(e) => setNewPatient({ ...newPatient, age: parseInt(e.target.value) || 0 })}
                  className="text-input"
                />
              </div>
            </div>
            <div className="form-group">
              <label>电话</label>
              <input
                type="tel"
                value={newPatient.phone}
                onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                className="text-input"
                placeholder="请输入联系电话"
              />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowPatientModal(false)}>取消</button>
              <button className="btn-primary" onClick={handleAddPatient}>确认添加</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TechnicianPage
