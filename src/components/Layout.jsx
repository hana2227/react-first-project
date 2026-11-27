import { NavLink, Outlet } from 'react-router-dom'
import { supabase } from '../supabaseClient'

function Layout({ email }) {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 Institute</h2>
        <nav>
          <NavLink to="/" end>📊 Dashboard</NavLink>
          <NavLink to="/students">👨‍🎓 Students</NavLink>
          <NavLink to="/courses">📚 Courses</NavLink>
        </nav>
        <div className="sidebar-footer">
          <p>{email}</p>
          <button onClick={() => supabase.auth.signOut()}>Logout</button>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout