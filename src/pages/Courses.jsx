import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function Courses() {
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({ name: '', duration: '', fees: '' })

  async function load() {
    const { data } = await supabase.from('courses').select('*').order('id')
    setCourses(data || [])
  }

  useEffect(() => { load() }, [])

  async function add(e) {
    e.preventDefault()
    if (!form.name) return
    await supabase.from('courses').insert({
      name: form.name,
      duration: form.duration,
      fees: Number(form.fees) || 0,
    })
    setForm({ name: '', duration: '', fees: '' })
    load()
  }

  async function remove(id) {
    if (!confirm('Delete this course?')) return
    await supabase.from('courses').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <h1 className="page-title">Courses</h1>
      <form className="form-row" onSubmit={add}>
        <input placeholder="Course name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Duration (e.g. 6 months)" value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })} />
        <input type="number" placeholder="Fees" value={form.fees}
          onChange={(e) => setForm({ ...form, fees: e.target.value })} />
        <button type="submit">Add Course</button>
      </form>
      <table>
        <thead>
          <tr><th>Name</th><th>Duration</th><th>Fees</th><th></th></tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.duration}</td>
              <td>{c.fees}</td>
              <td><button className="danger" onClick={() => remove(c.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Courses