import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function Students() {
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', course_id: '' })

  async function load() {
    const s = await supabase.from('students').select('*, courses(name)').order('id')
    const c = await supabase.from('courses').select('id, name')
    setStudents(s.data || [])
    setCourses(c.data || [])
  }

  useEffect(() => { load() }, [])

  async function add(e) {
    e.preventDefault()
    if (!form.name) return
    await supabase.from('students').insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      course_id: form.course_id || null,
    })
    setForm({ name: '', email: '', phone: '', course_id: '' })
    load()
  }

  async function remove(id) {
    if (!confirm('Delete this student?')) return
    await supabase.from('students').delete().eq('id', id)
    load()
  }

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h1 className="page-title">Students</h1>
      <form className="form-row" onSubmit={add}>
        <input placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <select value={form.course_id}
          onChange={(e) => setForm({ ...form, course_id: e.target.value })}>
          <option value="">Select course</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button type="submit">Add Student</button>
      </form>
      <input className="search" placeholder="🔍 Search student..." value={search}
        onChange={(e) => setSearch(e.target.value)} />
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th></th></tr>
        </thead>
        <tbody>
          {filtered.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.courses?.name || '-'}</td>
              <td><button className="danger" onClick={() => remove(s.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Students