---
description: Add client/insurance claim details to Goss-Trio quotation PDFs, check them, file them, and hand them back
argument-hint: <client> <claim no> <policy no> <date of loss> [insurer] [address]
---

Goss-Trio quotations (made in Word, so only PDFs exist) need the client's insurance
details added before Jacques sends them on. Do the whole job without asking Jacques to
re-explain or re-upload anything.

1. Find the PDFs yourself, in this order: files attached in this session
   (`/root/.claude/uploads/*/*.pdf`), then Gmail (search recent mail with PDF attachments
   and download them), then say plainly which place you checked. Do not wander the repo:
   it is the Fishing Maniacs website and holds no quotes.
2. Use the details given in `$ARGUMENTS` or in the latest message/screenshot (client name,
   address, insurer, claim no, policy no, date of loss). Do not ask for what is already there.
3. For every quote PDF run:
   `python3 -W ignore .claude/scripts/amend_quote.py <pdf> --client ... --attn ... --addr1 ... --addr2 ... --insurer ... --claim ... --policy ... --loss ... --label "<Palisade Fence|Temporary Fence|...>"`
   (needs `pip install pymupdf`). It fills Prepared for, Site address and Claim details,
   and files each result as `~/Goss-Trio/Quotations/<client>/<claim no>/<quote no> - <label>.pdf`.
4. Render page 1 (`pdftoppm -r 110 -png`), look at it, and confirm the table borders are
   intact and prices/quote numbers are untouched.
5. Send the finished PDFs to Jacques with SendUserFile and tell him what changed. The
   container is wiped when the session ends, so never leave the only copy in the folder.

Never commit quotes, bank details or claim numbers to this repo: it is published as a website.
