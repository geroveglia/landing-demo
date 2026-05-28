import { useState } from 'react'
import { useImages } from '../hooks/useImages'
import ImageCard from '../components/ImageCard'
import ImageModal from '../components/ImageModal'

export default function Gallery() {
  const { images, addImage, updateImage, deleteImage } = useImages()
  const [modal, setModal] = useState(null) // null | { mode: 'add'|'edit', image?: obj }
  const [search, setSearch] = useState('')

  const filtered = images.filter(
    (img) =>
      img.title.toLowerCase().includes(search.toLowerCase()) ||
      img.description.toLowerCase().includes(search.toLowerCase())
  )

  const handleSave = (data) => {
    if (modal?.mode === 'add') {
      addImage(data)
    } else if (modal?.mode === 'edit' && modal.image) {
      updateImage(modal.image.id, data)
    }
    setModal(null)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Galería de Imágenes</h1>
          <p className="text-dark-400 text-sm mt-1">{images.length} imagen{images.length !== 1 ? 'es' : ''}</p>
        </div>
        <button
          onClick={() => setModal({ mode: 'add' })}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
        >
          <span>+</span> Nueva Imagen
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar por título o descripción..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-sm focus:outline-none focus:border-primary-500 transition-colors"
        />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-dark-500">
          <div className="text-5xl mb-4">🖼️</div>
          <p className="text-lg mb-2">No hay imágenes{search ? ' que coincidan' : ' todavía'}</p>
          <p className="text-sm">{search ? 'Probá con otra búsqueda' : 'Subí la primera imagen para empezar'}</p>
          {!search && (
            <button
              onClick={() => setModal({ mode: 'add' })}
              className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg text-sm transition-colors"
            >
              + Subir Imagen
            </button>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((img) => (
            <ImageCard
              key={img.id}
              image={img}
              onEdit={() => setModal({ mode: 'edit', image: img })}
              onDelete={() => deleteImage(img.id)}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <ImageModal
          mode={modal.mode}
          image={modal.image}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
