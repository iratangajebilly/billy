import React, { useState, useEffect } from 'react'

export default function Home() {

  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [useUploads, setUseUploads] = useState(true)
  const [uploadStatus, setUploadStatus] = useState('')
  const [isAskOpen, setIsAskOpen] = useState(false)

  const [uploadError, setUploadError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [recentUploads, setRecentUploads] = useState([])

  const auth = JSON.parse(localStorage.getItem('ubi_auth') || 'null')
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001'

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

  async function handleSubmit(e) {
    e.preventDefault()
    setAnswer('')
    setError(null)
    if (!question.trim()) return
    setLoading(true)
    try {
      const resp = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, user: auth, useUploads })
      })

      const data = await resp.json()
      if (!resp.ok) throw new Error(data?.error || 'Server error')
      setAnswer(data.answer || '')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files?.[0] || null)
    setUploadStatus('')
    setUploadError('')
  }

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

  const handleDeleteUpload = async (uploadId) => {
    if (!confirm('Are you sure you want to delete this upload?')) return
    
    try {
      const response = await fetch(`${apiUrl}/api/uploads/${uploadId}`, {
        method: 'DELETE'
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Delete failed')
      }
      
      setRecentUploads(recentUploads.filter((u) => u.id !== uploadId))
      setUploadStatus('✓ Upload deleted successfully')
    } catch (error) {
      setUploadError(error.message)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.16),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.14),_transparent_30%)]" />
        <div className="relative max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-[32px] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="inline-flex items-center rounded-full bg-orange-500/15 px-3 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-orange-300 ring-1 ring-orange-500/30">
                  UBI Knowledge Workspace
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  One page for asking, uploading, and managing knowledge.
                </h1>
                <p className="mt-4 max-w-2xl text-slate-400 leading-8">
                  Use a single connected workspace for questions, document uploads, and offline AI context. Everything is organized and ready for fast, accurate results.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-lg">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">User</p>
                  <p className="mt-2 text-xl font-semibold text-white">{auth ? auth.name : 'Guest user'}</p>
                  <p className="text-slate-400">{auth ? auth.email : 'Sign in to save your uploads and chat records.'}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-lg">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Backend</p>
                  <p className="mt-2 text-xl font-semibold text-orange-300">Live on {apiUrl}</p>
                  <p className="text-slate-400">All uploads are stored in the backend knowledge database.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <section className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">AI assistant</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-semibold text-white">Ask UBI anything</h2>
                    <button
                      type="button"
                      onClick={() => setIsAskOpen((open) => !open)}
                      className="rounded-full border border-slate-700 bg-slate-950/90 px-2.5 py-1 text-sm font-semibold text-slate-100 transition hover:bg-slate-900"
                      aria-expanded={isAskOpen}
                      aria-label={isAskOpen ? 'Close ask section' : 'Open ask section'}
                    >
                      {isAskOpen ? '−' : '+'}
                    </button>
                  </div>
                </div>
              </div>

              {isAskOpen ? (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <label className="flex items-center gap-3 text-sm font-medium text-slate-300">
                    <input type="checkbox" checked={useUploads} onChange={(e) => setUseUploads(e.target.checked)} />
                    Use my uploads in answers
                  </label>
                  <label className="block text-sm font-medium text-slate-300">
                    Your question

                    <textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="What information do you need?"
                      className="mt-3 h-40 w-full rounded-3xl border border-slate-800 bg-slate-950/90 p-4 text-sm text-slate-100 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-500/20"
                    />
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? 'Processing…' : 'Send question'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setQuestion(''); setAnswer(''); setError(null) }}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      Clear
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-5 text-sm text-slate-400">
                  Click the plus button to open the ask section.
                </div>
              )}

              <div className="mt-6 space-y-4">
                {error && (
                  <div className="rounded-3xl border border-orange-500/30 bg-orange-500/10 p-4 text-orange-100">
                    <strong>Error</strong>: {error}
                  </div>
                )}
                {answer && (
                  <div className="rounded-3xl border border-orange-500/30 bg-slate-950/90 p-6 text-slate-100">
                    <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Answer</div>
                    <div className="mt-4 whitespace-pre-line text-base leading-7">{answer}</div>
                  </div>
                )}
              </div>
            </section>

            <section className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Knowledge uploads</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Upload files & images</h2>
                </div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">Indexed</span>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300">Pick a file</label>
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt,.csv,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 file:rounded-full file:border-0 file:bg-orange-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-950"
                  />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-sm text-slate-400">Supported: PDF, Word, Text, CSV, JPG, PNG</span>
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
                <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Recent uploads</div>
                  <ul className="mt-4 space-y-3 text-slate-300">
                    {recentUploads.slice(0, 5).map((upload) => (
                      <li key={upload.id} className="rounded-3xl bg-slate-900/90 p-4">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="font-semibold text-white">{upload.original_name}</p>
                            <p className="text-xs text-slate-500">{upload.content_type} · {upload.size} bytes</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-300">{new Date(upload.uploaded_at).toLocaleString()}</span>
                            <button
                              type="button"
                              onClick={() => handleDeleteUpload(upload.id)}
                              className="rounded-full bg-rose-950/80 px-3 py-1 text-xs font-medium text-rose-300 transition hover:bg-rose-900"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
