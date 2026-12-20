import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ActionsSoutien, SoutenirAssociation } from '../src/migration/ActionsSoutien';

describe('accès au soutien SOS SMB', () => {
  it('expose les numéros et le contact WhatsApp', () => {
    const html = renderToStaticMarkup(<ActionsSoutien />);
    expect(html).toContain('tel:+237670069084');
    expect(html).toContain('tel:+237691301464');
    expect(html).toContain('https://wa.me/237670069084');
    expect(html).toContain('aria-label="Contacter SOS SMB sur WhatsApp');
  });

  it('propose une adresse officielle pour les dons et le bénévolat', () => {
    const html = renderToStaticMarkup(<SoutenirAssociation />);
    expect(html).toContain('id="sos-soutenir"');
    expect(html).toContain('mailto:sos.smb5@gmail.com');
  });
});
