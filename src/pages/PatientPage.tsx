import { useState, useMemo } from 'react'
import { useAppStore } from '../store/appStore'
import './PatientPage.css'

function PatientPage() {
  const { patients, savePatient, deletePatient } = useAppStore()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingPatient, setEditingPatient] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    gender: '男' as '男' | '女',
    age: 30,
    phone: '',
    idCard: '',
    address: ''
  })

  const filteredPatients = useMemo(() => {
    if (!searchKeyword) return patients
    return patients.filter(p => 
      p.name.includes(searchKeyword) || 
      p.phone?.includes(searchKeyword) ||
      p.idCard?.includes(searchKeyword)
    )
  }, [patients, searchKeyword])

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN')
  }

  const handleAdd = () => {
    setEditingPatient(null)
    setFormData({ name: '', gender: '男', age: 30, phone: '', idCard: '', address: '' })
    setShowModal(true)
  }

  const handleEdit = (patient: any) => {
    setEditingPatient(patient)
    setFormData({
      name: patient.name,
      gender: patient.gender,
      age: patient.age,
      phone: patient.phone || '',
      idCard: patient.idCard || '',
      address: patient.address || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('确定要删除该患者吗？相关报告不会被删除。')) {
      await deletePatient(id)
    }
  }

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      alert('请输入患者姓名')
      return
    }

    if (editingPatient) {
      await savePatient({ ...editingPatient, ...formData })
    } else {
      await savePatient(formData)
    }

    setShowModal(false)
  }

  return (
    <div className="patient-page">
      <header className="page-header">
        <h2>患者管理</h2>
        <p className="subtitle">管理诊所患者信息</p>
      </header>

      <section className="card">
        <div className="toolbar">
          <div className="search-box">
            <input
              type="text"
              placeholder="搜索患者姓名、电话或身份证号..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="search-input"
            />
          </div>
          <button className="btn-primary" onClick={handleAdd}>
            + 新增患者
          </button>
        </div>

        <div className="patient-table-container">
          <table className="patient-table">
            <thead>
              <tr>
                <th>姓名</th>
                <th>性别</th>
                <th>年龄</th>
                <th>电话</th>
                <th>身份证号</th>
                <th>建档时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    暂无患者数据
                  </td>
                </tr>
              ) : (
                filteredPatients.map(patient => (
                  <tr key={patient.id} className="patient-row">
                    <td className="patient-name-cell">{patient.name}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.age}岁</td>
                    <td>{patient.phone || '--'}</td>
                    <td>{patient.idCard || '--'}</td>
                    <td>{formatDate(patient.createdAt)}</td>
                    <td>
                      <button 
                        className="btn-link edit-btn"
                        onClick={() => handleEdit(patient)}
                      >
                        编辑
                      </button>
                      <button 
                        className="btn-link delete-btn"
                        onClick={() => handleDelete(patient.id)}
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
          共 <strong>{filteredPatients.length}</strong> 位患者
        </div>
      </section>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editingPatient ? '编辑患者' : '新增患者'}</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>姓名 *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="text-input"
                  placeholder="请输入患者姓名"
                />
              </div>
              <div className="form-group">
                <label>性别</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as '男' | '女' })}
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
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                  className="text-input"
                />
              </div>
            </div>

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
              <label>身份证号</label>
              <input
                type="text"
                value={formData.idCard}
                onChange={(e) => setFormData({ ...formData, idCard: e.target.value })}
                className="text-input"
                placeholder="请输入身份证号"
              />
            </div>

            <div className="form-group">
              <label>地址</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="text-input"
                placeholder="请输入地址"
              />
            </div>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowModal(false)}>取消</button>
              <button className="btn-primary" onClick={handleSubmit}>
                {editingPatient ? '保存修改' : '确认添加'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PatientPage
