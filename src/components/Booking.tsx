import { FormEvent } from 'react'

export function Booking() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const lang = document.documentElement.lang === 'pt-BR' ? 'pt' : document.documentElement.lang
    const msgs: Record<string, string> = {
      pt: 'Mensagem enviada com sucesso!',
      en: 'Message sent successfully!',
      es: '¡Mensaje enviado con éxito!',
    }
    alert(msgs[lang] || msgs.pt)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <section className="booking" id="booking">
      <div className="container">
        <div className="booking-grid">
          <div className="booking-info reveal-left">
            <div className="section-header">
              <span className="section-label" data-i18n="booking.label">Agendamento</span>
            </div>
            <h2 data-i18n="booking.title">Agendar Consulta</h2>
            <p data-i18n="booking.subtitle">
              Agende uma consulta com nossos advogados experientes e alcance os melhores resultados.
            </p>
          </div>

          <div className="form-wrapper reveal-right">
            <form className="form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label data-i18n="form.firstname">Nome</label>
                  <input type="text" placeholder="João" required />
                </div>
                <div className="form-group">
                  <label data-i18n="form.lastname">Sobrenome</label>
                  <input type="text" placeholder="Silva" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label data-i18n="form.email">E-mail</label>
                  <input type="email" placeholder="joao@exemplo.com" required />
                </div>
                <div className="form-group">
                  <label data-i18n="form.phone">Telefone</label>
                  <input type="tel" placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div className="form-group">
                <label data-i18n="form.service">Serviço Necessário</label>
                <select required>
                  <option value="" disabled selected>Selecione...</option>
                  <option value="litigation">Litígios</option>
                  <option value="realestate">Direito Imobiliário</option>
                  <option value="business">Direito Empresarial</option>
                  <option value="immigration">Imigração</option>
                </select>
              </div>
              <div className="form-group">
                <label data-i18n="form.message">Mensagem</label>
                <textarea placeholder="Descreva seu caso..."></textarea>
              </div>
              <button type="submit" className="btn btn-gold btn-magnetic" style={{ width: '100%' }}>
                <span data-i18n="form.submit">Enviar Mensagem</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
