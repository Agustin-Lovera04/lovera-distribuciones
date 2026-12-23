// Leyenda obligatoria donde se publicitan bebidas alcohólicas (Ley 24.788, art. 6).
export default function AlcoholNotice({ className = '' }) {
  return (
    <p className={`alcohol-notice ${className}`}>
      <strong>Beber con moderación. Prohibida su venta a menores de 18 años.</strong>
    </p>
  )
}
