#!/usr/bin/env python3
"""Fill the 'Prepared for', 'Site address' and 'Claim details' boxes on a Goss-Trio
quotation PDF (page 1) and file the result under the right folder.

Usage:
  amend_quote.py SRC.pdf --client "Client Name" --attn "Contact Person" \
     --addr1 "1 Example Street," --addr2 "Town 0000" \
     --insurer "Insurer" --claim 000000000 --policy 0000000000 --loss "1 January 2027" \
     --label "Palisade Fence"
Output: ~/Goss-Trio/Quotations/<client>/<claim no>/<quote no> - <label>.pdf
"""
import argparse, os, re, subprocess, pymupdf

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("--client", required=True)
ap.add_argument("--attn", default=""); ap.add_argument("--addr1", required=True)
ap.add_argument("--addr2", default=""); ap.add_argument("--insurer", required=True)
ap.add_argument("--claim", required=True); ap.add_argument("--policy", required=True)
ap.add_argument("--loss", required=True); ap.add_argument("--label", default="Quotation")
ap.add_argument("--root", default=os.path.expanduser("~/Goss-Trio/Quotations"))
a = ap.parse_args()

d = pymupdf.open(a.src); p = d[0]
def r(t):
    h = p.search_for(t); assert h, f"not found on page 1: {t}"; return h[0]
quote_no = re.search(r"GT\d{4}", p.get_text()).group(0)
words = p.get_text("words")
valid = r("Valid for"); label_prep = r("Prepared for"); label_site = r("Site address")
x_lo, x_hi = label_prep.x1 + 8, valid.x0 - 4
def cell_lines(label):
    """Rects of each text line in the value cell to the right of a row label."""
    ws = [w for w in words if x_lo <= w[0] < x_hi and label.y0 - 3 <= w[1] and w[3] <= label.y1 + 40
          and (w[1] < label.y1 + 3 or label is label_site)]
    rows = {}
    for w in ws: rows.setdefault(round(w[3]), []).append(w)
    out = []
    for k in sorted(rows):
        rr = pymupdf.Rect(rows[k][0][:4])
        for w in rows[k]: rr |= pymupdf.Rect(w[:4])
        out.append(rr)
    return out
prep = cell_lines(label_prep)[0]
site = [x for x in cell_lines(label_site) if x.y0 > label_prep.y1 + 2]
addr = site[0]; addr2 = site[1] if len(site) > 1 else None
hd = r("Claim details")
hd_full = p.search_for("Claim details (to be completed by the insured or the insurer)")
rects = [prep, addr] + ([addr2] if addr2 else []) + (hd_full[:1] if hd_full else [])
for x in rects: p.add_redact_annot(x + (-0.5, 0, 0.5, 0), fill=False)
p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
def put(x, y1, t, bold=False, size=9.0):
    p.insert_text((x, y1 - 2.2), t, fontname="hebo" if bold else "helv", fontsize=size)
put(prep.x0, prep.y1, a.client + (f" (Attn: {a.attn})" if a.attn else ""))
put(addr.x0, addr.y1, a.addr1)
if a.addr2:
    ref = addr2 or pymupdf.Rect(addr.x0, addr.y0 + 12.5, addr.x1, addr.y1 + 12.5)
    put(ref.x0, ref.y1, a.addr2)
if hd_full: put(hd_full[0].x0, hd_full[0].y1, "Claim details", True, 10)
ins, cl, po, dl = r("Insurer"), r("Claim no"), r("Policy no"), r("Date of loss")
put(ins.x0 + 81, ins.y1, a.insurer); put(cl.x0 + 75, cl.y1, a.claim)
put(po.x0 + 81, po.y1, a.policy); put(dl.x0 + 75, dl.y1, a.loss)

out_dir = os.path.join(a.root, re.sub(r"[^\w .-]", "", a.client), a.claim)
os.makedirs(out_dir, exist_ok=True)
out = os.path.join(out_dir, f"{quote_no} - {a.label}.pdf")
d.save(out, garbage=3, deflate=True); print(out)
