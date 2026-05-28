import { useState, useEffect } from 'react'

const STORAGE_KEY = 'landing-demo-images'

export function useImages() {
  const [images, setImages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(images))
    } catch (e) {
      console.error('localStorage quota exceeded:', e)
    }
  }, [images])

  const persist = (newImages) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newImages))
    } catch (e) {
      console.error('localStorage quota exceeded:', e)
      alert('No hay espacio suficiente. Eliminá algunas imágenes para continuar.')
    }
  }

  const addImage = (image) => {
    const newImage = {
      id: crypto.randomUUID(),
      url: image.url.replace(/^javascript:/i, ''),
      title: image.title || 'Sin título',
      description: image.description || '',
      createdAt: new Date().toISOString(),
    }
    setImages((prev) => {
      const updated = [newImage, ...prev]
      persist(updated)
      return updated
    })
  }

  const updateImage = (id, updates) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, ...updates } : img)))
  }

  const deleteImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  return { images, addImage, updateImage, deleteImage }
}
