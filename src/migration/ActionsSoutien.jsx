
export function ActionsSoutien() {
  return (
    <>
      <div className="ouverture-sos" aria-hidden="true">
        <img src={import.meta.env.BASE_URL + 'images/logo.jpeg'} alt="" />
      </div>
      <aside className="acces-soutien" aria-label="Accès à l’aide">
        <span>Besoin d’aide ?</span>
        <a href="tel:+237670069084">670 069 084</a>
        <span className="separateur-soutien" aria-hidden="true">·</span>
        <a href="tel:+237691301464">691 301 464</a>
      </aside>
      <a
        className="whatsapp-sos"
        href="https://wa.me/237670069084"
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter SOS SMB sur WhatsApp (nouvel onglet)"
      >
        <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" />
          <path d="M8.3 7.3c.4-.3.9-.1 1.1.3l.9 1.9c.2.4.1.7-.2 1l-.6.6c.7 1.4 1.8 2.5 3.3 3.2l.6-.8c.3-.3.6-.4 1-.2l1.9.9c.4.2.5.6.3 1-.5 1.3-1.5 1.8-2.8 1.5-3.8-.9-6.7-3.7-7.6-7.3-.3-1.1.5-1.8 2.1-2.1Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}

export function SoutenirAssociation() {
  return (
    <section className="soutenir-sos" id="sos-soutenir" aria-labelledby="titre-soutenir">
        <div>
          <p className="sur-titre-sos">Agir avec nous</p>
          <h2 id="titre-soutenir">Soutenir SOS SMB</h2>
          <p>Pour proposer un don, un partenariat ou votre aide bénévole, contactez l’association.</p>
        </div>
        <a href="mailto:sos.smb5@gmail.com">Écrire à l’association</a>
    </section>
  );
}
