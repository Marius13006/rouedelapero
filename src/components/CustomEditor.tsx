import React from 'react'
import { upsertCustomChallenge, loadCustomChallenges, removeCustomChallenge } from '@lib/challenges-utils'
import { Language } from '@data/challenges'

export default function CustomEditor(){
  const [map, setMap] = React.useState<Record<string,Partial<Record<Language,string>>>>({})
  const [id, setId] = React.useState('custom_1')
  const [values, setValues] = React.useState<Partial<Record<Language,string>>>({})

  React.useEffect(()=>{
    setMap(loadCustomChallenges())
  },[])

  const handleSave = ()=>{
    if(!id) return
    upsertCustomChallenge(id, values)
    setMap(loadCustomChallenges())
    alert('Sauvegardé')
  }

  const handleDelete = (key:string)=>{
    if(!confirm('Supprimer ?')) return
    removeCustomChallenge(key)
    setMap(loadCustomChallenges())
  }

  return (
    <div className="min-h-screen flex items-start justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-4">Éditeur de défis personnalisés</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">ID</label>
          <input value={id} onChange={e=>setId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(['fr','en','es','de','it','pt'] as Language[]).map(l=> (
            <div key={l}>
              <label className="block text-sm font-medium">{l}</label>
              <input value={values[l]||''} onChange={e=>setValues(v=>({...v,[l]:e.target.value}))} className="mt-1 block w-full rounded-md border-gray-200" />
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={handleSave} className="px-4 py-2 bg-green-500 text-white rounded">Sauvegarder</button>
          <button onClick={()=>{setValues({}); setId('custom_'+(Object.keys(map).length+1))}} className="px-4 py-2 bg-gray-200 rounded">Reset</button>
        </div>

        <hr className="my-4" />
        <h3 className="font-semibold mb-2">Défis personnalisés</h3>
        <div className="space-y-2">
          {Object.keys(map).length===0 && <div className="text-sm text-gray-500">Aucun défi personnalisé.</div>}
          {Object.entries(map).map(([k,v])=> (
            <div key={k} className="flex items-center justify-between border rounded p-2">
              <div>
                <div className="font-medium">{k}</div>
                <div className="text-sm text-gray-600">{v.fr || Object.values(v)[0] || '—'}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>{ setId(k); setValues(v); window.scrollTo({top:0,behavior:'smooth'}) }} className="px-3 py-1 bg-blue-500 text-white rounded">Éditer</button>
                <button onClick={()=>handleDelete(k)} className="px-3 py-1 bg-red-500 text-white rounded">Suppr.</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
