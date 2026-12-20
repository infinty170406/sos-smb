#!/usr/bin/env python3
"""Prépare les structures React à partir des références locales StrongMinds.
Dépendance de régénération : lxml. Les fichiers générés suffisent pour compiler.
"""
import base64
import json
import re
import subprocess
from copy import deepcopy
from pathlib import Path
from lxml import html, etree

RACINE = Path(__file__).resolve().parents[1]
REF = RACINE / "reference/strongminds-interfaces"
SECTIONS = {
    "about": [0, 1, 2, 3, 4, 5, 6],
    "who-we-are": [1],
    "depression-treatment": list(range(9)),
    "scaling-through-partnerships": [2, 3],
    "strongminds-faqs": [1],
    "why-mental-health": [0, 1, 2, 3, 4, 5, 6],
    "evidence": [2],
    "multimedia": [1],
    "donate": [0, 1, 2, 3, 4, 6],
    "contact": [0, 1, 2],
    "strongminds-privacy-policy": [0],
}
TITRES = ("h1", "h2", "h3", "h4", "h5", "h6")


def classe(e, nom):
    return nom in (e.get("class") or "").split()


def trouver(e, nom):
    return next((x for x in e.iter() if isinstance(x.tag, str) and classe(x, nom)), None)


def slot(nom):
    return etree.Element("sos-slot", name=nom)


def remplacer(e, nom):
    if e is None or e.getparent() is None:
        return
    s = slot(nom)
    s.tail = e.tail
    e.getparent().replace(e, s)


def vider(e, nom):
    if e is None:
        return
    for enfant in list(e):
        e.remove(enfant)
    e.text = None
    e.append(slot(nom))


def css_visuel(css):
    # Les fonds des références utilisent uniquement les illustrations locales SOS SMB.
    return re.sub(r"url\(\s*(['\"]?)(https?:[^)]*?|/wp-content/[^)]*?)\1\s*\)",
                  'url("__VISUEL__")', css, flags=re.I)


def preparer(e, cle):
    if cle == "who-we-are-1":
        categories = [x for x in e.iter() if isinstance(x.tag, str) and classe(x, "team-category")]
        for categorie in categories[1:]:
            categorie.getparent().remove(categorie)
        vider(categories[0] if categories else None, "equipe")
    if cle == "why-mental-health-0":
        principal = trouver(e, "main-text")
        if principal is not None and not len(principal):
            principal.append(html.fromstring('<p><strong><span class="color-white font-size-70">Titre</span></strong></p>'))
    if cle == "about-6":
        destination = trouver(e, "right-column-content")
        if destination is not None:
            destination.append(slot("temoignages"))
    if cle == "strongminds-faqs-1":
        vider(trouver(e, "right-column-content"), "faq")
    if cle == "contact-1":
        formulaire = trouver(e, "gform_wrapper")
        if formulaire is not None:
            parent = formulaire
            while parent.getparent() is not None and parent.tag != "p" and parent is not e:
                parent = parent.getparent()
            remplacer(parent if parent.tag == "p" else formulaire, "contact")
    if cle == "donate-2":
        vider(trouver(e, "right-column-content"), "don")
    if cle == "depression-treatment-8":
        vider(trouver(e, "strongminds-carousel"), "carrousel")
    if cle == "multimedia-1":
        vider(trouver(e, "multimedia-container"), "galerie")
    if cle == "depression-treatment-6":
        lecteur = trouver(e, "video-left-link")
        if lecteur is not None:
            for enfant in list(lecteur):
                lecteur.remove(enfant)
            lecteur.text = None
            lecteur.append(etree.Element("img", src="@photo", alt="Illustration SOS SMB"))
    return e


def attribs(e):
    a = {}
    for k, v in e.attrib.items():
        if k.startswith("on") or k.startswith("data-") or k in ("srcset", "sizes", "target", "rel", "tabindex", "loading"):
            continue
        if k == "src" or k == "href" and e.tag == "img":
            continue
        if k == "style":
            v = css_visuel(v)
        if k in ("href", "xlink:href") and e.tag == "a":
            continue
        if k in ("alt", "title", "aria-label"):
            v = "Illustration SOS SMB" if k == "alt" else ""
        if k == "class":
            k = "className"
        if k == "for":
            k = "htmlFor"
        a[k] = v
    if e.tag == "img":
        classes = e.get("class") or ""
        a["src"] = "@ornement-droit" if "right-flourish" in classes else "@ornement-gauche" if "left-flourish" in classes else "@photo"
        a["alt"] = "" if "flourish" in classes else "Illustration SOS SMB"
        if "flourish" not in classes:
            a["loading"] = "lazy"
    return a


def modele(e):
    compteurs = {"titre": 0, "texte": 0, "action": 0}
    liaisons = {}
    for x in e.iter():
        if not isinstance(x.tag, str):
            continue
        if x.tag in TITRES:
            liaisons[x] = "titre:" + str(compteurs["titre"])
            compteurs["titre"] += 1
        elif x.tag in ("p", "li") and "".join(x.itertext()).strip():
            # Les paragraphes qui contiennent seulement un lien gardent leur structure.
            texte_direct = (x.text or "") + "".join((c.tail or "") for c in x)
            enfants_texte = any(c.tag not in ("a", "svg") and "".join(c.itertext()).strip() for c in x if isinstance(c.tag, str))
            if texte_direct.strip() or enfants_texte:
                liaisons[x] = "texte:" + str(compteurs["texte"])
                compteurs["texte"] += 1
        elif x.tag == "a" and "".join(x.itertext()).strip():
            liaisons[x] = "action:" + str(compteurs["action"])
            compteurs["action"] += 1

    def convertir(x, contexte=False, svg=False):
        if not isinstance(x.tag, str):
            return None
        tag = x.tag
        if tag in ("script", "iframe", "form", "object", "embed", "noscript"):
            return None
        if tag == "sos-slot":
            return {"slot": x.get("name")}
        if tag == "style":
            return {"tag": "style", "css": css_visuel(x.text or "")}
        svg = svg or tag == "svg"
        liaison = liaisons.get(x)
        dans_titre = any(p.tag in TITRES for p in x.iterancestors())
        if liaison and liaison.startswith("action:") and dans_titre:
            liaison = "lien-titre:" + liaison.split(":")[1]
        elif liaison and liaison.startswith("action:") and any(
            p in liaisons and liaisons[p].startswith("texte:") for p in x.iterancestors()
        ) and not classe(x, "button"):
            # Les fragments de lien source ne correspondent pas aux phrases SOS SMB.
            # Conserver leur mise en forme sans créer de destination trompeuse.
            tag = "span"
            liaison = None
        contexte = bool(liaison) or contexte
        enfants = []
        if x.text and (contexte or svg):
            enfants.append({"texte": x.text})
        for c in x:
            n = convertir(c, contexte, svg)
            if n:
                enfants.append(n)
            if c.tail and (contexte or svg):
                enfants.append({"texte": c.tail})
        return {"tag": tag, "attributs": attribs(x), "enfants": enfants,
                **({"liaison": liaison} if liaison else {})}
    return modele_final(convertir(e)), compteurs


def modele_final(n):
    return n


def main():
    modeles = {}
    docs = {}
    for nom, indices in SECTIONS.items():
        doc = html.parse(str(REF / (nom + ".html")))
        docs[nom] = doc
        sections = doc.xpath('//main//*[contains(concat(" ",normalize-space(@class)," ")," layout-section ")]')
        for i in indices:
            cle = f"{nom}-{i}"
            e = preparer(deepcopy(sections[i]), cle)
            arbre, compteurs = modele(e)
            modeles[cle] = {"arbre": arbre, "liaisons": compteurs}

    # La liste d’articles reprend le conteneur et une carte des archives.
    archive = deepcopy(docs.get("stories-and-updates") or html.parse(str(REF / "stories-and-updates.html")).xpath('//main/*')[0])
    if archive.tag != "div":
        archive = html.parse(str(REF / "stories-and-updates.html")).xpath('//main/*')[0]
    carte = deepcopy(archive.xpath(".//article")[0])
    modeles["carte-article"] = dict(zip(("arbre", "liaisons"), modele(carte)))
    liste = trouver(archive, "all-posts")
    remplacer(liste, "catalogue")
    modeles["archive"] = dict(zip(("arbre", "liaisons"), modele(archive)))

    equipe_doc = html.parse(str(REF / "who-we-are.html"))
    carte = deepcopy(trouver(equipe_doc.getroot(), "team-member"))
    modeles["carte-equipe"] = dict(zip(("arbre", "liaisons"), modele(carte)))
    galerie_doc = html.parse(str(REF / "multimedia.html"))
    carte = deepcopy(trouver(galerie_doc.getroot(), "single-multimedia"))
    lecteur = trouver(carte, "rll-youtube-player")
    if lecteur is not None:
        vider(lecteur, "image-galerie")
    modeles["carte-galerie"] = dict(zip(("arbre", "liaisons"), modele(carte)))

    carrousel_doc = html.parse(str(REF / "depression-treatment.html"))
    carte = deepcopy(trouver(carrousel_doc.getroot(), "single-slide"))
    modeles["carte-carrousel"] = dict(zip(("arbre", "liaisons"), modele(carte)))
    sortie = RACINE / "src/contenus/modelesReference.json"
    sortie.write_text(json.dumps(modeles, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    # Les ornements étaient déjà intégrés à la référence de l’accueil.
    accueil = html.parse(str(RACINE / "reference/StrongMinds_Accueil.html"))
    for sens, nom in [("right-flourish", "droit"), ("left-flourish", "gauche")]:
        img = trouver(accueil.getroot(), sens)
        source = img.get("src", "")
        if source.startswith("data:image/svg+xml;base64,"):
            (RACINE / f"src/assets/ornement-{nom}.svg").write_bytes(base64.b64decode(source.split(",", 1)[1]))
    subprocess.run(["node", "--input-type=module", "-e", """
      import {readFileSync, writeFileSync} from 'node:fs';
      import {recolorerSvgEncode} from './src/contenus/couleursInterface.js';
      for (const nom of ['droit', 'gauche']) {
        const chemin = 'src/assets/ornement-' + nom + '.svg';
        const base = readFileSync(chemin).toString('base64');
        writeFileSync(chemin, Buffer.from(recolorerSvgEncode('data:image/svg+xml;base64,' + base).split(',')[1], 'base64'));
      }
    """], cwd=RACINE, check=True)
    print(f"{len(modeles)} modèles préparés.")


if __name__ == "__main__":
    main()
