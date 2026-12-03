import React from 'react'

import { Link, Outlet, useLocation } from 'react-router-dom'

type NavItem = {
  path: string
  label: string
  emoji: string
}

const navItems: NavItem[] = [
  { path: '/', label: 'Главная', emoji: '🏠' },
  { path: '/game', label: 'Игра', emoji: '🎮' },
  { path: '/history', label: 'История', emoji: '📜' },
  { path: '/settings', label: 'Настройки', emoji: '⚙️' },
  { path: '/profile', label: 'Профиль', emoji: '👤' }
]

export const Layout: React.FC = () => {
  const location = useLocation()

  return (
    <div>
      <nav className="main-nav">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              <span className="nav-link__emoji">{item.emoji}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}