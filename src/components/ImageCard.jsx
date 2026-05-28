export default function ImageCard({ image, onEdit, onDelete }) {
  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl overflow-hidden group hover:border-primary-600/30 transition-all">
      <div className="aspect-video bg-dark-900 relative overflow-hidden">
        <img
          src={image.url}
          alt={image.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225" fill="%23334155"><rect width="400" height="225"/><text x="200" y="120" text-anchor="middle" fill="%2364748b" font-size="14">Imagen no disponible</text></svg>`
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-sm truncate">{image.title}</h3>
        <p className="text-dark-400 text-xs mt-1 truncate">{image.description || 'Sin descripción'}</p>
        <p className="text-dark-500 text-xs mt-2">
          {new Date(image.createdAt).toLocaleDateString('es-AR')}
        </p>
        <div className="flex gap-2 mt-3">
          <button
            onClick={onEdit}
            className="flex-1 px-3 py-1.5 text-xs border border-dark-600 hover:border-dark-400 rounded-lg transition-colors"
          >
            Editar
          </button>
          <button
            onClick={() => {
              if (confirm('¿Eliminar esta imagen?')) onDelete()
            }}
            className="px-3 py-1.5 text-xs border border-red-900/50 hover:border-red-700 hover:bg-red-900/20 text-red-400 rounded-lg transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}
