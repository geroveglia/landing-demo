import { useState } from 'react'

export default function ImageModal({ mode, image, onSave, onClose }) {
  const [url, setUrl] = useState(image?.url || '')
  const [title, setTitle] = useState(image?.title || '')
  const [description, setDescription] = useState(image?.description || '')
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(image?.url || '')

  const handleUrlChange = (value) => {
    setUrl(value)
    setPreview(value)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!url.trim()) {
      setError('La URL de la imagen es obligatoria')
      return
    }
    if (!title.trim()) {
      setError('El título es obligatorio')
      return
    }
    onSave({ url: url.trim(), title: title.trim(), description: description.trim() })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-dark-800 border border-dark-700 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <h2 className="text-lg font-bold mb-4">
            {mode === 'add' ? 'Nueva Imagen' : 'Editar Imagen'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Preview */}
            {preview && (
              <div className="aspect-video bg-dark-900 rounded-lg overflow-hidden">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>
            )}

            {/* URL */}
            <div>
              <label className="block text-sm font-medium mb-1">URL de la imagen</label>
              <input
                type="url"
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://ejemplo.com/imagen.jpg"
                className="w-full px-3 py-2 bg-dark-900 border border-dark-700 rounded-lg text-sm focus:outline-none focus:border-primary-500"
                autoFocus
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-1">Título</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nombre de la imagen"
                className="w-full px-3 py-2 bg-dark-900 border border-dark-700 rounded-lg text-sm focus:outline-none focus:border-primary-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-1">Descripción</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descripción opcional..."
                rows={2}
                className="w-full px-3 py-2 bg-dark-900 border border-dark-700 rounded-lg text-sm focus:outline-none focus:border-primary-500 resize-none"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium text-sm transition-colors"
              >
                {mode === 'add' ? 'Agregar' : 'Guardar'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-dark-600 hover:border-dark-400 rounded-lg text-sm transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
