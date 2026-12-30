import { useEffect, useState } from 'react'
import { CheckIcon, ShareIcon } from '../Icons/Icons.jsx'
import { track } from '../../utils/track.js'
import './shareButton.css'

// Link propio del producto. La página /p/ID/ la crea scripts/share-pages.mjs al
// publicar; en tu computadora (npm run dev) no existe y se usa el link directo.
function productLink(id) {
  const base = window.location.origin + import.meta.env.BASE_URL
  return import.meta.env.PROD ? `${base}p/${id}/` : `${base}#/?producto=${id}`
}

// En el celular abre el menú para compartir; en la computadora copia el link.
export default function ShareButton({ product, title }) {
  const [status, setStatus] = useState('') // '' | 'copied' | 'failed'
  const url = productLink(product.id)

  useEffect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => setStatus(''), 2500)
    return () => clearTimeout(timer)
  }, [status])

  async function share() {
    track('compartir-producto', { producto: product.name })
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title, url })
        return
      } catch (error) {
        if (error.name === 'AbortError') return // cerró el menú sin compartir
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className="share">
      <button type="button" className="share__button" onClick={share}>
        {status === 'copied' ? <CheckIcon size={20} /> : <ShareIcon size={20} />}
        <span role="status">{status === 'copied' ? 'Link copiado' : 'Compartir producto'}</span>
      </button>
      {status === 'failed' && (
        <input className="share__link" readOnly value={url} aria-label="Link del producto" onFocus={(e) => e.target.select()} />
      )}
    </div>
  )
}
