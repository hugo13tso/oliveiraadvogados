export function Marquee() {
  const items = [
    { key: 'services.litigation', label: 'Litígios' },
    { key: 'services.realestate', label: 'Direito Imobiliário' },
    { key: 'services.business', label: 'Direito Empresarial' },
    { key: 'services.immigration', label: 'Imigração' },
    { key: 'services.personalinjury', label: 'Acidentes Pessoais' },
    { key: 'services.individual', label: 'Pessoa Física' },
  ]

  return (
    <div className="marquee-section">
      <div className="marquee-track" id="marqueeTrack">
        {[...items, ...items].map((item, i) => (
          <span key={i}>
            <span className="marquee-item" data-i18n={item.key}>{item.label}</span>
            <span className="marquee-separator">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
