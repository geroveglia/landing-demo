import { useState, useEffect } from 'react'

const STORAGE_KEY = 'gallery-images'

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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(images))
  }, [images])

  const addImage = (image) => {
    const newImage = {
      id: crypto.randomUUID(),
      url: image.url,
      title: image.title || 'Sin título',
      description: image.description || '',
      createdAt: new Date().toISOString(),
    }
    setImages((prev) => [newImage, ...prev])
  }

  const updateImage = (id, updates) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, ...updates } : img)))
  }

  const deleteImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  return { images, addImage, updateImage, deleteImage }
}
