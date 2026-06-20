import type { PageType } from '../App'
import './Sidebar.css'

interface SidebarProps {
  currentPage: PageType
  onNavigate: (page: PageType) => void
}

const menuItems = [
  { id: 'technician' as PageType, label: '技师录入', icon: '📋' },
  { id: 'doctor' as PageType, label: '医生确认', icon: '👨‍⚕️' },
  { id: 'reports' as PageType, label: '报告列表', icon: '📄' },
  { id: 'patients' as PageType, label: '患者管理', icon: '👥' },
  { id: 'settings' as PageType, label: '系统设置', icon: '⚙️' }
]

function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">🦷</div>
        <h1 className="app-title">口腔放射报告</h1>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p className="version">v1.0.0</p>
      </div>
    </aside>
  )
}

export default Sidebar
