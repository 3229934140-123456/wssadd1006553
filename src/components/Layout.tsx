import { ReactNode } from 'react'
import Sidebar from './Sidebar'
import type { PageType } from '../App'
import './Layout.css'

interface LayoutProps {
  currentPage: PageType
  onNavigate: (page: PageType) => void
  children: ReactNode
}

function Layout({ currentPage, onNavigate, children }: LayoutProps) {
  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} onNavigate={onNavigate} />
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout
