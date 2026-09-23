import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState('')
  const [uploadError, setUploadError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [recentUploads, setRecentUploads] = useState([])

  const navigate = useNavigate()
  const auth = JSON.parse(localStorage.getItem('ubi_auth') || 'null')
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001'

  function logout() {
    localStorage.removeItem('ubi_auth')
    navigate('/login')
  }

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files?.[0] || null)
    setUploadStatus('')
    setUploadError('')
  }

  useEffect(() => {
    async function loadUploads() {
      try {
        const resp = await fetch(`${apiUrl}/api/uploads`)
        if (!resp.ok) return
        const data = await resp.json()
        if (Array.isArray(data)) {
          setRecentUploads(data)
        }
      } catch (err) {
        console.warn('Unable to load recent uploads', err)
      }
    }

    loadUploads()
  }, [apiUrl])

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadError('Please select a file to upload.')
      setUploadStatus('')
      return
    }

    const formData = new FormData()
    formData.append('file', selectedFile)
    formData.append('userEmail', auth?.email || '')
    formData.append('userName', auth?.name || '')
    setIsUploading(true)
    setUploadError('')
    setUploadStatus('')

    try {
      const response = await fetch(`${apiUrl}/api/upload`, {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Upload failed')
      }

      setUploadStatus(`✓ ${data.message} Source: ${data.source}. Status: ${data.status}`)
      setSelectedFile(null)
      setRecentUploads(data.recentUploads || recentUploads)
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.12),_transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-[32px] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl backdrop-blur">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Dashboard overview</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">Welcome back, {auth?.name || auth?.email || 'User'}</h1>
              </div>
              <button
                onClick={logout}
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-orange-200 transition hover:border-orange-400 hover:text-orange-300"
              >
                Logout
              </button>
            </div>
            <p className="mt-4 max-w-2xl text-slate-400">Your UBI workspace is designed for easy access to AI guidance, quick insights, and ongoing productivity. Use the Home page to submit new questions anytime.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <section className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Quick actions</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Get started fast</h2>
              <p className="mt-3 text-slate-400">Head to the home page and ask UBI a question. The assistant is ready for summaries, ideas, and support.</p>
            </section>

            <section className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Session stats</p>
              <div className="mt-4 space-y-3 text-slate-300">
                <div className="flex items-center justify-between rounded-3xl bg-slate-950/80 p-4">
                  <span>Active user</span>
                  <strong className="text-orange-300">{auth?.email || 'none'}</strong>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-slate-950/80 p-4">
                  <span>Assistant ready</span>
                  <strong className="text-orange-300">Yes</strong>
                </div>
              </div>
            </section>

            <section className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">UI guidance</p>
              <ul className="mt-3 space-y-3 text-slate-300">
                <li className="rounded-3xl bg-slate-950/80 p-4">Professional layout with focused panels</li>
                <li className="rounded-3xl bg-slate-950/80 p-4">Accent colors for actions and progress</li>
                <li className="rounded-3xl bg-slate-950/80 p-4">Consistent spacing and readable forms</li>
              </ul>
            </section>
          </div>

          <div className="mt-6 rounded-[32px] border border-slate-800 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Knowledge upload</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Upload Knowledge</h2>
            <p className="mt-3 text-slate-400">Upload a document or image to add it to the offline knowledge base.</p>

            <div className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-slate-200">Choose a file</label>
              <input
                type="file"
                accept=".pdf,.docx,.txt,.csv,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 file:rounded-full file:border-0 file:bg-orange-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-950"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm text-slate-400">Supported: PDF, Word, Text, CSV, JPEG, PNG</span>
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUploading ? 'Uploading...' : 'Upload Knowledge'}
                </button>
              </div>

              {uploadStatus && <p className="rounded-3xl bg-emerald-950/80 px-4 py-3 text-sm text-emerald-300">{uploadStatus}</p>}
              {uploadError && <p className="rounded-3xl bg-rose-950/80 px-4 py-3 text-sm text-rose-300">{uploadError}</p>}
            </div>

            {recentUploads.length > 0 && (
              <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Recent uploads</div>
                <ul className="mt-4 space-y-3 text-slate-300">
                  {recentUploads.slice(0, 5).map((upload) => (
                    <li key={upload.id} className="rounded-3xl bg-slate-900/90 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">{upload.original_name}</p>
                          <p className="text-xs text-slate-500">{upload.content_type} · {upload.size} bytes</p>
                        </div>
                        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-300">{new Date(upload.uploaded_at).toLocaleString()}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
