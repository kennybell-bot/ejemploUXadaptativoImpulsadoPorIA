import React, { useState } from 'react'
import axios from 'axios'
import ProductPage from './components/ProductPage'
import './styles/App.css'

const USER_FILES = [
  '/users/user_frequent.json',
  '/users/user_new.json',
  '/users/user_visual.json'
]

export default function App() {
  const [profile, setProfile] = useState(null)
  const [category, setCategory] = useState(null)
  const [code, setCode] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSelect(file) {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(file)
      const data = await res.json()
      setProfile(data)

      const resp = await axios.post('http://localhost:5000/classify', data)
      setCategory(resp.data.category)
      setCode(resp.data.code)
    } catch (err) {
      setError(err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-root">
      <div className="app-header">
        <h2>Tienda - Demo UX Adaptativa</h2>
      </div>

      <div className="app-body">
        <aside className="sidebar">
          <h3>Perfiles de usuario</h3>
          <ul className="profile-list">
            {USER_FILES.map((f) => (
              <li key={f}>
                <button className="profile-btn" onClick={() => handleSelect(f)}>{f.split('/').pop()}</button>
              </li>
            ))}
          </ul>

          {loading && <div className="muted">Cargando y clasificando...</div>}
          {error && <div className="error">{error}</div>}

          {profile && (
            <div className="selected-profile card">
              <div className="card-header">Perfil seleccionado</div>
              <pre className="profile-json">{JSON.stringify(profile, null, 2)}</pre>
              <div className="profile-meta"><strong>Categoría:</strong> {category} {code !== null && `(${code})`}</div>
            </div>
          )}
        </aside>

        <main className="main-view">
          <h3>Página de producto (vista adaptada)</h3>
          <ProductPage categoryCode={code} />
        </main>
      </div>
    </div>
  )
}
