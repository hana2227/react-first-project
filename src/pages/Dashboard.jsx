import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function Dashboard() {
  const [stats, setStats] = useState({ students: 0, courses: 0, fees: 0 })

  useEffect(() => {
    async function load() {
      const s = await supabase.from('students').select('*', { count: 'exact', head: true })
      const c = await supabase.from('courses').select('fees')
      const totalFees = (c.data || []).reduce((sum, x) => sum + Number(x.fees || 0), 0)
      setStats({ students: s.count || 0, courses: c.data?.length || 0, fees: totalFees })
    }
    load()
  }, [])

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <div className="stats">
        <div className="stat-card"><h3>{stats.students}</h3><p>Total Students</p></div>
        <div className="stat-card"><h3>{stats.courses}</h3><p>Total Courses</p></div>
        <div className="stat-card"><h3>{stats.fees}</h3><p>Total Course Fees</p></div>
      </div>
    </div>
  )
}

export default Dashboard