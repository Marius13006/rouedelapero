import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { getAllPremiumQuestions, addPremiumQuestion, updatePremiumQuestion, deletePremiumQuestion, importPremiumQuestions, exportPremiumQuestions, PremiumQuestion } from '@/lib/premium-questions'
import { useLocation } from 'wouter'

export default function PremiumManagePage() {
  const [, setLocation] = useLocation()
  const [items, setItems] = React.useState<PremiumQuestion[]>(() => getAllPremiumQuestions())
  const [selectedId, setSelectedId] = React.useState<string | null>(items[0]?.id ?? null)
  const [jsonImport, setJsonImport] = React.useState('')

  React.useEffect(() => {
    setItems(getAllPremiumQuestions())
  }, [])

  function refresh() {
    setItems(getAllPremiumQuestions())
  }

  function handleAdd() {
    const newQ = addPremiumQuestion({ text: 'Nouvelle question premium', tags: [], enabled: true })
    setItems(getAllPremiumQuestions())
    setSelectedId(newQ.id)
  }

  function handleSaveEdit(id: string, text: string) {
    updatePremiumQuestion(id, { text })
    refresh()
  }

  function handleDelete(id: string) {
    deletePremiumQuestion(id)
    refresh()
    if (selectedId === id) setSelectedId(null)
  }

  function handleImport() {
    try {
      const parsed = JSON.parse(jsonImport)
      if (!Array.isArray(parsed)) throw new Error('JSON must be an array')
      importPremiumQuestions(parsed)
      setJsonImport('')
      refresh()
      alert('Importé avec succès')
    } catch (e: any) {
      alert('Erreur import JSON: ' + (e?.message || e))
    }
  }

  function handleExport() {
    const out = exportPremiumQuestions()
    // trigger download
    const blob = new Blob([out], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'premium-questions.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 text-white">
      <div className="max-w-5xl mx-auto bg-white/6 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Gestion Premium — Questions</h1>
          <div className="flex items-center gap-2">
            <Button onClick={() => setLocation('/')}>Retour</Button>
            <Button onClick={handleAdd}>Ajouter</Button>
            <Button onClick={handleExport}>Exporter</Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-1 bg-white/5 rounded p-3 max-h-[60vh] overflow-auto">
            <div className="text-sm mb-2">Questions ({items.length})</div>
            <ul>
              {items.map((it) => (
                <li key={it.id} className={`p-2 rounded cursor-pointer ${selectedId === it.id ? 'bg-amber-400 text-black' : 'hover:bg-white/10'}`} onClick={() => setSelectedId(it.id)}>
                  <div className="text-xs font-semibold">{it.id}</div>
                  <div className="text-[13px] truncate">{it.text}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2">
            {selectedId ? (
              (() => {
                const current = items.find((x) => x.id === selectedId)!
                return (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-semibold">Édition</div>
                      <div className="flex gap-2">
                        <Button onClick={() => handleDelete(current.id)} variant="destructive">Supprimer</Button>
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="text-xs">ID</div>
                      <div className="text-sm font-mono text-white/80">{current.id}</div>
                    </div>
                    <div className="mb-2">
                      <div className="text-xs">Texte</div>
                      <Textarea value={current.text} onChange={(e: any) => handleSaveEdit(current.id, e.target.value)} rows={6} />
                    </div>
                    <div className="mt-4">
                      <Button onClick={refresh}>Recharger</Button>
                    </div>
                  </div>
                )
              })()
            ) : (
              <div className="text-sm text-white/70">Sélectionne une question à droite pour l'éditer</div>
            )}

            <div className="mt-6">
              <div className="text-sm font-semibold mb-2">Importer JSON</div>
              <Textarea value={jsonImport} onChange={(e: any) => setJsonImport(e.target.value)} rows={6} placeholder='[ { "id": "x", "text": "..." }, ... ]' />
              <div className="mt-2 flex gap-2">
                <Button onClick={handleImport}>Importer</Button>
                <Button onClick={() => { setJsonImport('') }} variant="ghost">Effacer</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
