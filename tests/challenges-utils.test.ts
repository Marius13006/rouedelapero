import { describe, it, expect, beforeEach } from 'vitest'
import { loadCustomChallenges, saveCustomChallenges, upsertCustomChallenge, removeCustomChallenge, buildWheelItems, getChallengeText } from '../src/lib/challenges-utils'

beforeEach(()=>{
  localStorage.clear()
})

describe('challenges-utils', ()=>{
  it('can save and load customs', ()=>{
    saveCustomChallenges({'c_1': {fr:'Un test'}} as any)
    const m = loadCustomChallenges()
    expect(m['c_1'].fr).toBe('Un test')
  })

  it('upsert and remove', ()=>{
    upsertCustomChallenge('c_2',{fr:'Bonjour'})
    expect(loadCustomChallenges()['c_2'].fr).toBe('Bonjour')
    removeCustomChallenge('c_2')
    expect(loadCustomChallenges()['c_2']).toBeUndefined()
  })

  it('buildWheelItems returns items and getChallengeText resolves base', ()=>{
    const items = buildWheelItems(['friends_1','friends_2'], 'fr' as any)
    expect(items.length).toBe(2)
    expect(getChallengeText('friends_1','fr' as any)).toContain('Fais')
  })
})
