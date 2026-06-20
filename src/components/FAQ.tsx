import { useState } from 'react'

interface FAQItem {
  qKey: string
  aKey: string
  question: string
  answer: string
}

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0)

  const items: FAQItem[] = [
    {
      qKey: 'faq.q1',
      aKey: 'faq.a1',
      question: 'O que é direito de danos?',
      answer: 'O direito de danos é uma área do direito que lida com reclamações de indivíduos que sofreram danos devido à negligência ou ações de outras partes.',
    },
    {
      qKey: 'faq.q2',
      aKey: 'faq.a2',
      question: 'Posso negociar com empresas de seguro?',
      answer: 'Embora você possa negociar por conta própria, é frequentemente benéfico buscar assistência de um advogado especializado.',
    },
    {
      qKey: 'faq.q3',
      aKey: 'faq.a3',
      question: 'O que fazer se minha reclamação for negada?',
      answer: 'Entre em contato conosco imediatamente. Nossos advogados podem ajudá-lo a apelar da decisão.',
    },
    {
      qKey: 'faq.q4',
      aKey: 'faq.a4',
      question: 'Como encontrar o advogado certo?',
      answer: 'Agende uma consulta gratuita conosco para discutir seu caso e indicar o melhor caminho.',
    },
  ]

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-info reveal-left">
            <div className="section-header">
              <span className="section-label" data-i18n="faq.label">FAQ</span>
            </div>
            <h2 data-i18n="faq.title">Agendamento Online</h2>
            <p data-i18n="faq.subtitle">
              Agende sua consulta conosco em apenas alguns cliques! Nosso sistema facilita escolher a data e horário ideais.
            </p>
            <div className="faq-categories">
              <span data-i18n="faq.categories">Categorias</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="faq-list reveal-right">
            {items.map((item, i) => (
              <div key={i} className={`faq-item ${activeIndex === i ? 'active' : ''}`}>
                <div className="faq-question" onClick={() => setActiveIndex(activeIndex === i ? -1 : i)}>
                  <span data-i18n={item.qKey}>{item.question}</span>
                  <div className="faq-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>
                <div className="faq-answer">
                  <div className="faq-answer-content" data-i18n={item.aKey}>
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
