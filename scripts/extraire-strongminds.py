#!/usr/bin/env python3
"""Exporte des références de structure StrongMinds, sans scripts ni textes originaux.
Dépendances locales : Python 3, lxml et curl.
"""
import argparse
import concurrent.futures
import hashlib
import json
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import urljoin, urlparse

from lxml import html, etree

PAGES = {
    "about": ("Qui sommes-nous", "/association"),
    "who-we-are": ("Notre équipe", "/association#equipe"),
    "depression-treatment": ("Nos programmes", "/programmes"),
    "scaling-through-partnerships": ("Nos partenariats", "/programmes#partenariats"),
    "strongminds-faqs": ("Questions fréquentes", "/programmes#faq"),
    "stories-and-updates": ("Actualités", "/actualites"),
    "multimedia": ("Galerie", "/actualites#galerie"),
    "why-mental-health": ("S’informer", "/ressources"),
    "evidence": ("Ressources", "/ressources"),
    "donate": ("Faire un don", "/don"),
    "contact": ("Contact", "/contact"),
    "strongminds-privacy-policy": ("Politique de confidentialité", "/confidentialite"),
}
NOMS = {
    "About Us": "Qui sommes-nous", "Our Story": "Notre histoire", "Team": "Équipe",
    "Staff": "Équipe", "Board & Advisors": "Conseil", "Careers": "Bénévolat",
    "Supporters": "Partenaires", "FAQ": "FAQ", "Contact": "Contact",
    "What We Do": "Nos programmes", "Who We Serve": "Nos publics",
    "Our Impact": "Nos actions", "Blog": "S’informer", "Search": "Rechercher",
    "Donate": "Faire un don", "DONATE": "DONNER", "MENU": "MENU",
    "CLOSE": "FERMER", "Privacy Policy": "Confidentialité",
    "Learn More": "En savoir plus", "LEARN MORE": "EN SAVOIR PLUS",
}
PHRASES = [
    "SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être.",
    "Nos actions associent écoute, prévention, sensibilisation et formation.",
    "La santé mentale est un droit pour tous et mérite une attention dans chaque milieu.",
    "Découvrez les ressources et les possibilités de soutien proposées par l’association.",
    "Ensemble, nous favorisons des échanges respectueux et accessibles à chacun.",
]
ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "reference" / "strongminds-interfaces"


def telecharger(url):
    return subprocess.check_output(
        ["curl", "-L", "--fail", "--silent", "--show-error", "--max-time", "65", url]
    )


def absolu(valeur, base):
    if not valeur or valeur.startswith(("data:", "#", "blob:")):
        return valeur
    return urljoin(base, valeur)


def css_absolu(css, base):
    def remplacer(m):
        valeur = m.group(1).strip().strip("'\x22")
        return 'url("' + absolu(valeur, base).replace('"', '%22') + '")'
    return re.sub(r"url\(\s*([^)]*?)\s*\)", remplacer, css, flags=re.I)


def texte_reference(texte, contexte, titre, index):
    normalise = " ".join(texte.split())
    if not normalise:
        return texte
    debut = re.match(r"\s*", texte).group()
    fin = re.search(r"\s*$", texte).group()
    if normalise in NOMS:
        remplacement = NOMS[normalise]
    elif contexte == "h1":
        remplacement = titre
    elif contexte in ("h2", "h3", "h4", "h5", "h6"):
        remplacement = ["Notre mission", "Écoute et accompagnement", "Prévention et sensibilisation",
                        "Formation et ressources", "Agir ensemble"][index % 5]
    elif contexte in ("a", "button", "label", "summary") and len(normalise) < 70:
        remplacement = ["En savoir plus", "Découvrir", "Nous contacter"][index % 3]
    else:
        mots = PHRASES[index % len(PHRASES)].split()
        nombre = max(1, len(normalise.split()))
        remplacement = " ".join((mots * (nombre // len(mots) + 1))[:nombre])
    return debut + remplacement + fin


def exporter(page, brut, styles):
    titre = PAGES[page][0]
    base = "https://strongminds.org/" + page + "/"
    doc = html.document_fromstring(brut)
    for el in doc.xpath("//script|//noscript|//iframe|//object|//embed|//base|//comment()|//aside[contains(@class,'gdpr')]"):
        if el.getparent() is not None:
            el.drop_tree()
    for el in doc.xpath("//meta"):
        if el.getparent() is not None:
            el.getparent().remove(el)
    for el in doc.xpath("//link"):
        if "stylesheet" not in (el.get("rel") or "").lower().split():
            el.getparent().remove(el)
            continue
        url = absolu(el.get("href"), base)
        if not url or url not in styles:
            el.getparent().remove(el)
            continue
        el.attrib.clear()
        el.set("rel", "stylesheet")
        el.set("href", "styles/" + styles[url])

    head = doc.find("head")
    head.insert(0, etree.Element("meta", charset="utf-8"))
    head.insert(1, etree.Element("meta", name="viewport", content="width=device-width, initial-scale=1"))
    t = doc.find("head/title")
    if t is None:
        t = etree.SubElement(doc.find("head"), "title")
    t.text = titre + " — référence de structure"
    doc.set("lang", "fr")
    for el in doc.xpath("//style"):
        el.text = css_absolu(el.text or "", base)
    for el in doc.xpath("//*"):
        if not isinstance(el.tag, str):
            continue
        if el.tag == "img":
            for origine, cible in [("data-lazy-src", "src"), ("data-lazy-srcset", "srcset"), ("data-src", "src")]:
                if el.get(origine):
                    el.set(cible, el.get(origine))
        for attr, valeur in list(el.attrib.items()):
            nom = attr.lower()
            if nom.startswith("on") or nom.startswith("data-") or nom in ("integrity", "nonce", "action", "formaction", "target", "ping"):
                del el.attrib[attr]
            elif nom in ("src", "poster"):
                el.set(attr, absolu(valeur, base))
            elif nom == "srcset":
                # Les candidats WordPress utilisent des URL absolues.
                if "data:" not in valeur:
                    el.set(attr, ", ".join(absolu(v.strip().split()[0], base) + (" " + " ".join(v.strip().split()[1:]) if len(v.strip().split()) > 1 else "") for v in valeur.split(",") if v.strip()))
                else:
                    del el.attrib[attr]
            elif nom == "style":
                el.set(attr, css_absolu(valeur, base))
            elif nom in ("alt", "title", "aria-label", "placeholder") and valeur:
                el.set(attr, {"alt": "Illustration de référence", "placeholder": "Saisir votre texte"}.get(nom, titre))
            elif nom == "href" and el.tag == "a" and not valeur.startswith("#"):
                url = urlparse(absolu(valeur, base))
                chemin = url.path.strip("/")
                cle = "about" if chemin == "about-mental-health-organization-strongminds" else chemin
                el.set(attr, cle + ".html" + ("#" + url.fragment if url.fragment else "") if url.hostname in ("strongminds.org", "www.strongminds.org") and cle in PAGES else "#")
            elif nom == "value" and el.tag == "input" and el.get("type") not in ("checkbox", "radio"):
                el.set(attr, "")

    corps = doc.find("body")
    index = 0
    for el in corps.iter():
        if not isinstance(el.tag, str):
            continue
        if el.tag not in ("style", "script") and el.text and el.text.strip():
            contexte = next((p.tag for p in [el, *el.iterancestors()] if p.tag in
                             ("h1", "h2", "h3", "h4", "h5", "h6", "a", "button", "label", "summary")), el.tag)
            el.text = texte_reference(el.text, contexte, titre, index)
            index += 1
        if el.tail and el.tail.strip():
            el.tail = texte_reference(el.tail, el.getparent().tag if el.getparent() is not None else "", titre, index)
            index += 1
    head = doc.find("head")
    etree.SubElement(head, "link", rel="stylesheet", href="reference.css")
    etree.SubElement(corps, "script", src="reference.js")
    return html.tostring(doc, encoding="utf-8", method="html", doctype="<!doctype html>")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sources", type=Path, help="Répertoire contenant les HTML téléchargés")
    args = parser.parse_args()
    DEST.mkdir(parents=True, exist_ok=True)
    (DEST / "styles").mkdir(exist_ok=True)
    def source(page):
        if args.sources:
            return (args.sources / (page + ".html")).read_bytes()
        return telecharger("https://strongminds.org/" + page + "/")
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        sources = dict(zip(PAGES, pool.map(source, PAGES)))
    urls = set()
    for page, brut in sources.items():
        doc = html.document_fromstring(brut)
        for el in doc.xpath("//link[contains(@rel,'stylesheet')]"):
            url = absolu(el.get("href"), "https://strongminds.org/" + page + "/")
            if url:
                urls.add(url)
    styles = {url: hashlib.sha256(url.encode()).hexdigest()[:16] + ".css" for url in sorted(urls)}
    def style(item):
        url, nom = item
        contenu = telecharger(url).decode("utf-8")
        (DEST / "styles" / nom).write_text(css_absolu(contenu, url), encoding="utf-8")
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(style, styles.items()))
    manifeste = {}
    for page, brut in sources.items():
        (DEST / (page + ".html")).write_bytes(exporter(page, brut, styles))
        source_doc = html.document_fromstring(brut)
        canonique = source_doc.xpath("//link[@rel='canonical']/@href")
        manifeste[page] = {"source": "https://strongminds.org/" + page + "/",
                            "canonique": canonique[0] if canonique else None,
                            "page_sos": PAGES[page][1], "sha256_source": hashlib.sha256(brut).hexdigest()}
    (DEST / "manifest.json").write_text(json.dumps(manifeste, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(sources)} pages et {len(styles)} feuilles de style exportées.")


if __name__ == "__main__":
    main()
