import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api } from './api'

type ProfileData = {
  bio: string | null
  hoursPerWeek: number | null
  links: string[]
  skills: string[]
}

const split = (text: string) => text.split(',').map((s) => s.trim()).filter(Boolean)

export default function Profile() {
  const [form, setForm] = useState({ bio: '', hours: '', links: '', skills: '' })
  const [loaded, setLoaded] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api<ProfileData>('/users/me/profile')
      .then((p) => {
        setForm({
          bio: p.bio ?? '',
          hours: p.hoursPerWeek?.toString() ?? '',
          links: p.links.join(', '),
          skills: p.skills.join(', '),
        })
        setLoaded(true)
      })
      .catch(() => setMessage('Could not load your profile. Try logging in again.'))
  }, [])

  async function save(e: FormEvent) {
    e.preventDefault()
    setMessage('')
    try {
      await api(
        '/users/me/profile',
        {
          bio: form.bio,
          hoursPerWeek: form.hours === '' ? null : Number(form.hours),
          links: split(form.links),
          skills: split(form.skills),
        },
        'PUT',
      )
      setMessage('Profile saved.')
    } catch {
      setMessage('Could not save. Check your links and hours, or log in again.')
    }
  }

  const set = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value })

  return (
    <form onSubmit={save}>
      <h1>Your profile</h1>
      <p><textarea rows={4} maxLength={500} placeholder="Bio" value={form.bio}
        onChange={(e) => set('bio', e.target.value)} /></p>
      <p><input type="number" min={0} max={168} placeholder="Hours per week" value={form.hours}
        onChange={(e) => set('hours', e.target.value)} /></p>
      <p><input placeholder="Links, separated by commas" value={form.links}
        onChange={(e) => set('links', e.target.value)} /></p>
      <p><input placeholder="Skills, separated by commas" value={form.skills}
        onChange={(e) => set('skills', e.target.value)} /></p>
      <button disabled={!loaded}>Save</button>
      {message && <p role="status">{message}</p>}
      <p><Link to="/">Back to home</Link></p>
    </form>
  )
}