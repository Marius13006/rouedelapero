import React from 'react'

export function useToast(){
  const toast = (options:{title?:string, description?:string})=>{
    alert(`${options.title || ''} - ${options.description || ''}`)
  }
  return { toast }
}
