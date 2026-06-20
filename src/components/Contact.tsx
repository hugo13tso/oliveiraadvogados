export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-brand reveal">
            <h3>OLIVEIRA<br />ADVOGADOS</h3>
            <p data-i18n="contact.desc">
              Escritório de advocacia dedicado a fornecer aconselhamento jurídico excepcional e compassivo.
            </p>
            <div className="contact-social">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">ig</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="YouTube">yt</a>
            </div>
          </div>

          <div className="contact-column reveal delay-1">
            <h6 data-i18n="contact.usefullinks">Links Úteis</h6>
            <ul>
              <li><a href="#services" data-i18n="services.realestate">Direito Imobiliário</a></li>
              <li><a href="#services" data-i18n="services.personalinjury">Acidentes Pessoais</a></li>
              <li><a href="#services" data-i18n="services.business">Direito Empresarial</a></li>
              <li><a href="#about" data-i18n="nav.about">Sobre</a></li>
              <li><a href="#faq" data-i18n="nav.faq">FAQ</a></li>
            </ul>
          </div>

          <div className="contact-column reveal delay-2">
            <h6 data-i18n="contact.contact">Contato</h6>
            <ul>
              <li><a href="#contact" data-i18n="nav.contact">Contato</a></li>
              <li><a href="#booking" data-i18n="booking.assessment">Avaliação</a></li>
              <li><a href="#booking" data-i18n="nav.booking">Agendamento</a></li>
            </ul>
          </div>
        </div>

        <div className="map-container reveal">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6346!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzgnMDQuNiJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Oliveira Advogados"
          />
        </div>
      </div>
    </section>
  )
}
