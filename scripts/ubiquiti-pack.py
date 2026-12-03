#!/usr/bin/env python3
 
import glob
import html
import json
import os
import re
import shutil
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF = os.path.join(ROOT, "public/assets/images/reference-images")
IMG_OUT = os.path.join(ROOT, "public/assets/images/ubiquiti/wifi")
PDF_OUT = os.path.join(ROOT, "public/assets/datasheets/ubiquiti/wifi")
DATA_OUT = os.path.join(ROOT, "app/components/UbiquitiProduct/products/data")
INDEX_TS = os.path.join(ROOT, "app/components/UbiquitiProduct/products/index.ts")

VOID = {"img", "br", "input", "meta", "link", "source", "hr", "wbr"}


# ---------- tiny DOM ----------
class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs), parent, []

    def cls(self):
        return self.attrs.get("class", "").split()

    def all(self, tag=None, cls=None, **attrs):
        out = []
        for c in self.children:
            if isinstance(c, Node):
                if (tag is None or c.tag == tag) and (cls is None or cls in c.cls()) and all(c.attrs.get(k.replace("_", "-")) == v for k, v in attrs.items()):
                    out.append(c)
                out.extend(c.all(tag, cls, **attrs))
        return out

    def first(self, tag=None, cls=None, **attrs):
        r = self.all(tag, cls, **attrs)
        return r[0] if r else None

    def kids(self, tag=None):
        return [c for c in self.children if isinstance(c, Node) and (tag is None or c.tag == tag)]


class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root", {})
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def parse(src):
    b = Builder()
    b.feed(src)
    return b.root


def text(n, sep=""):
    if n is None:
        return ""
    if isinstance(n, str):
        return n
    if n.tag in ("svg", "script", "style"):
        return ""
    if n.tag == "br":
        return " "
    return sep.join(text(c, sep) for c in n.children)


def clean(s):
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def t(n):
    return clean(text(n))


def value(dd):
    """A spec value: <small> becomes a bracketed note, <br> a separator."""
    parts, smalls = [], []
    for c in dd.children:
        if isinstance(c, str):
            parts.append(c)
        elif c.tag == "small":
            smalls.append(t(c))
        elif c.tag == "br":
            parts.append("; ")
        else:
            parts.append(text(c))
    main = clean("".join(parts)).strip(" ;")
    for s in smalls:
        if not s:
            continue
        main = f"{main} {s}" if s.startswith(("(", "+")) else f"{main} ({s})"
    return main.strip()


def head(sec, intro=True):
    eyebrow = t(sec.first("div", "eyebrow"))
    h2 = sec.first("h2")
    pre, ac, br = [], "", False
    for c in h2.children:
        if isinstance(c, str):
            pre.append(c)
        elif "br" in c.cls():
            br = True
        elif "ac" in c.cls():
            ac = t(c)
        else:
            pre.append(text(c))
    pre = clean("".join(pre))
    heading = f"{pre}\n {ac}" if (ac and br) else clean(f"{pre} {ac}")
    out = {"tag": eyebrow, "heading": heading, "highlightLast": len(ac.split()) if ac else 0}
    if intro:
        out["subhead"] = t(sec.first("p", "intro"))
    return out


# ---------- assets ----------
used_images = set()


def asset(src): 
    m = re.match(r"^/images/ubiquiti/(.+)$", src)
    if not m:
        return src
    used_images.add(m.group(1))
    return f"/assets/images/ubiquiti/{m.group(1)}"


def datasheet(href):
    m = re.match(r"^/downloads/ubiquiti/(.+)$", href)
    rel = m.group(1)
    dst = os.path.join(os.path.dirname(PDF_OUT), rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(os.path.join(REF, "pdfs", rel), dst)
    return f"/assets/datasheets/ubiquiti/{rel}"


# ---------- sections ----------
def section(root, label):
    for s in root.all("section"):
        if s.attrs.get("aria-labelledby") == label or s.attrs.get("aria-label") == label:
            return s
    return None


def slug_of(url):
    """Page slug from a pack URL, without the "ubiquiti-" prefix: .../ubiquiti-ac-mesh-pro -> ac-mesh-pro."""
    return re.sub(r"^ubiquiti-", "", url.rstrip("/").split("/")[-1])


def raw(src, label):
    """Raw HTML of a section, for parts kept as markup (SVG icons)."""
    return re.search(r'aria-labelledby="' + label + r'">(.*?)</section>', src, re.S).group(1)


def strip(fragment):
    return clean(re.sub(r"<[^>]+>", "", fragment))


def model_value(label, short):
    return label if label.split()[0] == short.split()[0] else f"{short} {label}"


def page(path):
    src = open(path, encoding="utf-8").read()
    root = parse(src)
    canonical = slug_of(re.search(r'<link rel="canonical" href="([^"]+)"', src).group(1))
    title = clean(re.search(r"<title>(.*?)</title>", src, re.S).group(1))
    desc = clean(re.search(r'<meta name="description" content="([^"]*)"', src).group(1))
    og_alt = clean(re.search(r'<meta property="og:image:alt" content="([^"]*)"', src).group(1))
    kind = "switch" if "/store/network-switches" in src else "wifi"

    # ----- hero -----
    hero = section(root, "h1")
    name = t(hero.first("h1"))
    short = re.sub(r"^Ubiquiti\s+", "", name)
    info = hero.first("div", "cx-info")
    switch = info.first("div", "msw")
    mmap = {}  # data-set -> model value
    labels = {}
    if switch:
        for b in switch.kids("button"):
            lab = t(b)
            mmap[b.attrs["data-set"]] = model_value(lab, short)
            labels[b.attrs["data-set"]] = lab
    gallery, starts = [], {}
    for g in hero.all("div", "cx-gallery"):
        starts[g.attrs.get("data-m")] = len(gallery)
        for b in g.all("button"):
            gallery.append({"src": asset(b.attrs["data-src"]), "alt": clean(b.attrs.get("data-alt", ""))})
    keys, mkeys = [], {k: {} for k in mmap}
    for d in info.first("dl", "u-kv").kids("div"):
        lab = t(d.first("dt"))
        dds = d.kids("dd")
        plain = [x for x in dds if "data-m" not in x.attrs]
        keys.append({"label": lab, "value": value(plain[0] if plain else dds[0])})
        for x in dds:
            if "data-m" in x.attrs:
                mkeys[x.attrs["data-m"]][lab] = value(x)
    about = []
    about_box = info.first("div", "about")
    for li in about_box.all("li") if about_box else []:
        b = li.first("b")
        lab = t(b).rstrip(":")
        full = t(li)
        about.append({"label": lab, "text": clean(full[len(t(b)):])})
    badge = info.first("span", "s-badge")
    hero_out = {
        "tag": t(info.first("div", "eyebrow")) or t(badge),
        "description": t(info.first("p", "sub")),
        "gallery": gallery,
        "keys": keys,
        "about": about,
    }
    sku = info.first("span", "s-sku")
    if sku:
        hero_out["sku"] = t(sku)
    hl = info.first("ul", "s-hl")
    if hl:
        hero_out["chips"] = [t(li) for li in hl.kids("li")]
    if mmap:
        hero_out["models"] = [
            {"value": mmap[k], "label": labels[k], "gallery": starts.get(k, 0), "keys": mkeys[k]} for k in mmap
        ]

    # ----- radio bands -----
    rd = section(root, "rd")

    def bands_of(container):
        out = []
        for a in container.all("article", "u-band"):
            h3 = a.first("h3")
            small = h3.first("small")
            band = clean("".join(c if isinstance(c, str) else "" for c in h3.children))
            rate = a.first("div", "u-rate")
            use = a.first("p", "u-use")
            dl = a.first("dl")
            specs = []
            if dl:
                dts, dds = dl.kids("dt"), dl.kids("dd")
                specs = [{"label": t(x), "value": value(y)} for x, y in zip(dts, dds)]
            item = {
                "band": band,
                "rate": t(rate.first("b")),
                "rateLabel": t(rate.first("span")),
                "use": t(use),
                "specs": specs,
            }
            if small:
                item["role"] = t(small)
            mimo = a.first("span", "mimo")
            if mimo:
                item["mimo"] = t(mimo)
            if {"lead", "top"} & set(a.cls()):
                item["main"] = True
            out.append(item)
        return out

    bands_out = None
    if rd:  # Wi-Fi pages only
        groups = rd.all("div", "u-bands")
        bands_out = head(rd)
        if len(groups) > 1 and mmap:
            bands_out["variants"] = [
                {"value": mmap[g.attrs["data-m"]], "label": labels[g.attrs["data-m"]], "bands": bands_of(g)} for g in groups
            ]
            bands_out["bands"] = bands_out["variants"][0]["bands"]
        else:
            bands_out["bands"] = bands_of(groups[0])
        note = rd.first("p", "u-note")
        if note:
            bands_out["note"] = t(note)

    # ----- design & connections (Wi-Fi) / front & rear panels (switches) -----
    dc = section(root, "dc")
    design, panels = None, None
    if dc.first("div", "u-dtext"):
        design = head(dc, intro=False)
        bg = re.search(r"background-image:url\(([^)]+)\)", dc.attrs.get("style", ""))
        if bg:
            design["background"] = asset(bg.group(1))
        media = []
        for fig in dc.all("figure", "u-dmedia"):
            img = fig.first("img")
            leads = []
            for sp in fig.all("span", "u-lead"):
                style = dict(
                    (k.strip(), v.strip()) for k, v in (x.split(":", 1) for x in sp.attrs.get("style", "").split(";") if ":" in x)
                )
                lead = {"text": t(sp.first("em")), "top": style.get("top", "50%")}
                if "right" in style:
                    lead["right"] = style["right"]
                if "left" in style:
                    lead["left"] = style["left"]
                leads.append(lead)
            m = {
                "image": asset(img.attrs["src"]),
                "alt": clean(img.attrs.get("alt", "")),
                "width": int(img.attrs.get("width", 1000)),
                "height": int(img.attrs.get("height", 700)),
                "leads": leads,
            }
            if fig.attrs.get("data-m") in mmap:
                m["model"] = mmap[fig.attrs["data-m"]]
            media.append(m)
        dtext = dc.first("div", "u-dtext")
        design["paragraphs"] = [t(p) for p in dtext.kids("p")]
        design["media"] = media
        ports = []
        for p in dtext.all("div", "u-port"):
            item = {"value": t(p.first("b")), "label": t(p.first("span"))}
            if p.attrs.get("data-m") in mmap:
                item["model"] = mmap[p.attrs["data-m"]]
            ports.append(item)
        design["ports"] = ports
        lst = []
        ul = dtext.first("ul", "u-list")
        for li in ul.kids("li") if ul else []:
            item = {"text": t(li)}
            if li.attrs.get("data-m") in mmap:
                item["model"] = mmap[li.attrs["data-m"]]
            lst.append(item)
        design["list"] = lst

    else:
        dc_src = raw(src, "dc")
        img = dc.first("figure", "s-pimg")
        img = img.first("img") if img else None
        panels = {
            **head(dc),
            **(
                {"image": {"src": asset(img.attrs["src"]), "alt": clean(img.attrs.get("alt", "")), "width": int(img.attrs.get("width", 1200)), "height": int(img.attrs.get("height", 800))}}
                if img
                else {}
            ),
            "cards": [
                {"icon": icon.strip(), "title": strip(h3), "text": strip(p)}
                for icon, h3, p in re.findall(
                    r'<div class="s-pc"><span class="s-ico"><svg[^>]*>(.*?)</svg></span><div><h3>(.*?)</h3><p>(.*?)</p></div></div>', dc_src, re.S
                )
            ],
        }

    # ----- performance & scale (switches) -----
    perf = None
    pf = section(root, "pf")
    if pf:
        body_div = pf.first("div", "s-pf")
        groups, cur = [], None
        for k in body_div.kids():
            if k.tag == "h3":
                cur = {"label": t(k), "stats": []}
                groups.append(cur)
            elif cur is not None:
                for tile in k.kids("div"):
                    cur["stats"].append({"value": t(tile.first("b")), "label": t(tile.first("span"))})
        perf = {**head(pf), "groups": groups}

    # ----- wireless features (icons kept as inner SVG markup) -----
    fid = "wf" if section(root, "wf") else "nf"  # "Wireless features" on Wi-Fi pages, "Network Features" on switches
    f_src = raw(src, fid)
    feats = []
    for icon, h3, p in re.findall(
        r'<article class="u-feat"><span class="chip"><svg[^>]*>(.*?)</svg></span><h3>(.*?)</h3><p>(.*?)</p></article>', f_src, re.S
    ) + re.findall(
        r'<article class="s-feat"><span class="s-ico"><svg[^>]*>(.*?)</svg></span><div><h3>(.*?)</h3><p>(.*?)</p></div></article>', f_src, re.S
    ):
        feats.append({"icon": icon.strip(), "title": strip(h3), "description": strip(p)})
    features = {**head(section(root, fid)), "items": feats}

    # ----- guest access & policies -----
    policies = None
    gp = section(root, "gp")
    if gp:
        policies = {
            **head(gp),
            "cards": [
                {"kicker": t(c.first("span", "k")), "title": t(c.first("h3")), "items": [t(li) for li in c.all("li")]}
                for c in gp.all("div", "u-pcard")
            ],
        }

    # ----- specifications -----
    sp = section(root, "sp")
    tabs = {b.attrs["aria-controls"]: t(b) for b in sp.all("button", "u-tab")}

    def groups_of(dl, title):
        gs = [{"title": title, "open": True, "rows": []}]
        kids = dl.kids()
        i = 0
        while i < len(kids):
            k = kids[i]
            if k.tag == "dt" and "sub-h" in k.cls():
                gs.append({"title": t(k), "open": True, "rows": []})
            elif k.tag == "dt":
                dd = kids[i + 1] if i + 1 < len(kids) and kids[i + 1].tag == "dd" else None
                gs[-1]["rows"].append({"label": t(k), "value": value(dd) if dd else ""})
                i += 1
            i += 1
        return [g for g in gs if g["rows"]]

    def columns(gs):
        """Split groups into two columns in reading order, balanced by row count."""
        if len(gs) == 1 and len(gs[0]["rows"]) > 10:  # one long group: split its rows
            rows = gs[0]["rows"]
            half = (len(rows) + 1) // 2
            return [[{**gs[0], "rows": rows[:half]}], [{**gs[0], "title": gs[0]["title"] + " (cont.)", "rows": rows[half:]}]]
        sizes = [len(g["rows"]) + 1 for g in gs]
        total, run, cut = sum(sizes), 0, len(gs)
        for i, n in enumerate(sizes):
            if run + n / 2 > total / 2 and i > 0:
                cut = i
                break
            run += n
        return [c for c in (gs[:cut], gs[cut:]) if c]

    def tab_group(dl, title):
        """One group for a whole tab; its sub-headings become full-width rows (multi-model pages)."""
        rows = []
        for g in groups_of(dl, title):
            if g["title"] != title:
                rows.append({"value": g["title"]})
            rows.extend(g["rows"])
        return {"title": title, "open": True, "rows": rows}

    panes = []
    pane_nodes = sp.all("div", "u-pane")
    if mmap and any(p.first("dl").attrs.get("data-m") for p in pane_nodes):
        for k in mmap:
            gs = []
            for p in pane_nodes:
                dl = p.first("dl", data_m=k) or p.first("dl")
                gs.append(tab_group(dl, tabs.get(p.attrs["id"], t(p.first("h3")))))
            panes.append({"label": labels[k], "model": mmap[k], "columns": columns(gs)})
    else:
        for p in pane_nodes:
            gs = []
            for dl in p.kids("dl") or p.all("dl"):
                gs.extend(groups_of(dl, tabs.get(p.attrs["id"], t(p.first("h3")))))
            panes.append({"label": tabs.get(p.attrs["id"], t(p.first("h3"))), "columns": columns(gs)})
    specs = {
        **head(sp),
        "note": t(sp.first("p", "note")),
        "datasheet": datasheet(sp.first("a", "dl").attrs["href"]),
        "panes": panes,
    }

    # ----- accessories -----
    accessories = None
    ac = section(root, "ac")
    if ac:
        items = []
        for a in [x for x in ac.all("article") if {"u-ac", "u-ac1"} & set(x.cls())]:
            img = a.first("img")
            items.append(
                {
                    "image": asset(img.attrs["src"]),
                    "alt": clean(img.attrs.get("alt", "")),
                    **({"sku": t(a.first("span", "sku"))} if a.first("span", "sku") else {}),
                    "title": t(a.first("h3")),
                    "text": t(a.first("p")),
                    **({"enquire": True} if a.first("a") else {}),
                }
            )
        accessories = {**head(ac), "items": items}

    # ----- FAQs -----
    fq = section(root, "fq")
    faq = {
        **head(fq, intro=False),
        "items": [{"question": t(d.first("summary").first("span")), "answer": t(d.first("p"))} for d in fq.all("details")],
    }

    # ----- related -----
    rl = section(root, "rl")
    rel = []
    for a in rl.all("a", "rc"):
        h3 = a.first("h3")
        card_title = clean("".join(c if isinstance(c, str) else "" for c in h3.children)).replace("\xa0", " ").strip()
        lbl = a.first("span", "lbl2")
        rel.append(
            {
                "slug": slug_of(a.attrs["href"]),
                "title": card_title,
                **({"text": t(lbl)} if lbl else {}),
                "image": asset(a.first("img").attrs["src"]),
            }
        )
    related = {**head(rl), "items": rel}

    # ----- enquiry -----
    ct = section(root, "ct")
    eq_head = head(ct, intro=False)
    selected = re.search(r"<option selected>([^<]*)</option>", src)
    model = clean(selected.group(1)) if selected else short

    return {
        "kind": kind,
        "slug": canonical,
        "name": name,
        "short": short,
        "model": model,
        "seo": {"title": title, "description": desc, "imageAlt": og_alt},
        "hero": hero_out,
        **({"bands": bands_out} if bands_out else {}),
        **({"design": design} if design else {}),
        **({"panels": panels} if panels else {}),
        **({"perf": perf} if perf else {}),
        "features": features,
        **({"policies": policies} if policies else {}),
        "specs": specs,
        **({"accessories": accessories} if accessories else {}),
        "faq": faq,
        "related": related,
        "enquiry": {"heading": eq_head["heading"], "highlightLast": eq_head["highlightLast"]},
    }


# ---------- category page (01 Category Page/index.html) ----------
# Wi-Fi and switch category ranges
CAT_OUT = {
    "wifi": os.path.join(ROOT, "app/components/UbiquitiCategory/range.json"),
    "switch": os.path.join(ROOT, "app/components/UbiquitiCategory/switches-range.json"),
}


def category(path, kind):
    """Families, product cards and FAQs of a Ubiquiti category page (Wi-Fi or switches)."""
    src = open(path, encoding="utf-8").read()
    root = parse(src)
    families = []
    for g in root.all("div", "grp"):
        products = []
        for card in g.all("div", "p-card"):
            img = card.first("img")
            name = card.first("a", "p-name")
            ask = [a for a in card.all("a") if a.attrs.get("data-enq")]
            products.append(
                {
                    "slug": slug_of(name.attrs["href"]),
                    "name": t(name),
                    "type": t(card.first("div", "p-type")),
                    "text": t(card.first("div", "p-body").first("p")),
                    "caps": [t(c) for c in card.first("div", "caps").kids("span")],
                    "standard": card.attrs.get("data-std", ""),
                    "image": asset(img.attrs["src"]),
                    "alt": clean(img.attrs.get("alt", "")),
                    "model": ask[0].attrs.get("data-model", t(name)) if ask else t(name),
                }
            )
        head = g.first("div", "grp-head")
        grid = g.first("div", "range-grid")
        families.append(
            {
                "id": g.attrs.get("data-g"),
                "title": t(head.first("h3")),
                "text": t(head.first("p")),
                "cols": 3 if grid and "c3" in grid.cls() else 4,
                "products": products,
            }
        )
    faq = []
    for d in root.first("div", "faq").all("details"):
        spans = d.first("summary").first("span", "q").kids("span")
        faq.append({"question": t(spans[-1]), "answer": t(d.first("p"))})
    hero = re.search(r'class="hero-img" src="([^"]+)"', src)
    data = {"hero": asset(hero.group(1)), "families": families, "faq": faq}
    out = CAT_OUT[kind]
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"{kind} category: {len(families)} families, {sum(len(f['products']) for f in families)} products, {len(faq)} FAQs")


def main():
    pack = sys.argv[1]
    os.makedirs(DATA_OUT, exist_ok=True)
    kinds, written = set(), set()
    for path in sorted(glob.glob(os.path.join(pack, "*/*/index.html"))):
        data = page(path)
        kinds.add(data["kind"])
        written.add(data["slug"])
        with open(os.path.join(DATA_OUT, f"{data['slug']}.json"), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
        bands = data.get("bands")
        extra = (
            f"bands={len(bands['bands'])}{'x' + str(len(bands['variants'])) if bands.get('variants') else ''}"
            if bands
            else f"panels={len(data['panels']['cards'])} perf={'/'.join(str(len(g['stats'])) for g in data['perf']['groups'])}"
        )
        print(
            f"{data['slug']:<36} {data['kind']:<6} gallery={len(data['hero']['gallery']):<2} {extra}"
            f" feats={len(data['features']['items'])} panes={len(data['specs']['panes'])} acc={len(data.get('accessories', {}).get('items', []))}"
            f" faq={len(data['faq']['items'])} rel={len(data['related']['items'])} models={len(data['hero'].get('models', []))}"
        )
    # Drop data files of these kinds that this run did not write (renamed or removed products)
    for f in glob.glob(os.path.join(DATA_OUT, "*.json")):
        old = json.load(open(f, encoding="utf-8"))
        if old.get("kind", "wifi") in kinds and old["slug"] not in written:
            os.remove(f)
            print(f"removed stale {os.path.basename(f)}")
    cat = os.path.join(os.path.dirname(pack.rstrip("/")), "01 Category Page", "index.html")
    if len(kinds) == 1 and os.path.exists(cat):
        category(cat, kinds.pop())
    for rel in sorted(used_images):
        dst = os.path.join(os.path.dirname(IMG_OUT), rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(os.path.join(REF, rel), dst)
    print(f"copied {len(used_images)} images")

    # Registry of every generated product (all packs run so far), split by kind
    def ident(slug):
        return re.sub(r"[^a-zA-Z0-9]", "_", slug)

    by_kind = {"wifi": [], "switch": []}
    for f in sorted(glob.glob(os.path.join(DATA_OUT, "*.json"))):
        slug = os.path.basename(f)[:-5]
        by_kind[json.load(open(f, encoding="utf-8")).get("kind", "wifi")].append(slug)
    lines = [
        "// Generated by scripts/ubiquiti-pack.py from the Ubiquiti dev pack. Do not edit by hand: re-run the script.",
        'import type { UbiquitiProductData } from "../Index";',
        'import { fromPack, type PackProduct } from "../pack";',
    ]
    lines += [f'import {ident(s)} from "./data/{s}.json";' for k in by_kind for s in by_kind[k]]
    for k, name, where in (
        ("wifi", "ubiquitiWifiProducts", "/store/wifi-access-points/ubiquiti/<slug>"),
        ("switch", "ubiquitiSwitchProducts", "/store/network-switches/ubiquiti/<slug>"),
    ):
        var = f"{k}Packs"
        lines += [
            "",
            f"const {var} = [{', '.join(ident(s) for s in by_kind[k])}] as PackProduct[];",
            f"const {k}Live = new Set({var}.map((p) => p.slug));",
            f"// Ubiquiti {'Wi-Fi' if k == 'wifi' else 'switch'} product pages under {where}",
            f"export const {name}: Record<string, UbiquitiProductData> = Object.fromEntries(",
            f"  {var}.map((p) => [p.slug, fromPack(p, {k}Live)]),",
            ");",
        ]
    with open(INDEX_TS, "w") as f:
        f.write("\n".join(lines) + "\n")
    print(f"registry: {len(by_kind['wifi'])} Wi-Fi, {len(by_kind['switch'])} switch products")


if __name__ == "__main__":
    main()
