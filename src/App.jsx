import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Auth from './Auth'

function App() {
  const [session, setSession] = useState(null)
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    )
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return
    async function getTasks() {
      const { data, error } = await supabase.from('tasks').select('*')
      if (error) console.error(error)
      else setTasks(data)
    }
    getTasks()
  }, [session])

  if (!session) return <Auth />

    return (
    <div className="card">
      <h1>My Tasks</h1>
      <p className="user-email">Logged in: {session.user.email}</p>
      <ul>
        {tasks.map((item) => (
          <li key={item.id}>{item.task}</li>
        ))}
      </ul>
      <br />
      <button onClick={() => supabase.auth.signOut()}>Logout</button>
    </div>
  )
}

export default App