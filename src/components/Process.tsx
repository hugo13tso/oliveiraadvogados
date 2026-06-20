import { useState } from 'react'

export function Process() {
  const [activeTab, setActiveTab] = useState('business')

  const tabs = [
    { key: 'business', label: 'Direito Empresarial' },
    { key: 'litigation', label: 'Litígios' },
    { key: 'realestate', label: 'Direito Imobiliário' },
    { key: 'personalinjury', label: 'Acidentes' },
  ]

  const steps = [
    { icon: '📋', titleKey: 'process.step1.title', descKey: 'process.step1.desc' },
    { icon: '⚖️', titleKey: 'process.step2.title', descKey: 'process.step2.desc' },
    { icon: '📊', titleKey: 'process.step3.title', descKey: 'process.step3.desc' },
    { icon: '✓', titleKey: 'process.step4.title', descKey: 'process.step4.desc' },
  ]

  return (
    <section className="process" id="process">
      <div className="container">
        <div className="process-header reveal">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <span className="section-label" data-i18n="process.label">Processo</span>
          </div>
          <h2 data-i18n="process.title">Nosso Fluxo de Trabalho</h2>
          <p data-i18n="process.subtitle">
            Nosso fluxo de trabalho é meticulosamente elaborado para garantir o tratamento perfeito de suas questões jurídicas.
          </p>
        </div>

        <div className="process-tabs reveal">
          {tabs.map(tab => (
            <button
              key={tab.key}
              className={`process-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="process-timeline reveal">
          <div className="process-steps">
            {steps.map((step, i) => (
              <div key={i} className="process-step">
                <div className="process-step-icon">{step.icon}</div>
                <h5 data-i18n={step.titleKey}></h5>
                <p data-i18n={step.descKey}></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
