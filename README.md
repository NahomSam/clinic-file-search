# clinic-file-search

Find any paper patient file in seconds: photo, on-device OCR (Amharic/English), search by name. Free and open source for small clinics.

## The problem

Many small clinics still keep patient files on paper. When a patient returns, staff may have to search boxes or shelves by hand to find the right folder. That wastes time, keeps patients waiting, and risks a file being lost or damaged.

## The idea

A phone-first tool that helps staff index paper files without uploading patient information:

1. Photograph the cover of a paper file (or a sample form while testing).
2. Run OCR in the browser to extract the name and other text.
3. Correct the text with one tap if OCR got it wrong.
4. Save where the physical file lives (for example: "Shelf B, Box 3").
5. Later, search by name and go straight to that shelf or box.

The index stays on the device. This prototype does not upload photos or records to a server.

## Prototype status

This is an early prototype for testing with sample or blank forms only. Do not use it with real patient records yet.

What works in `index.html`:

- Add a file record with a name, optional card number, physical location, and notes.
- Attach a photo and run browser-based OCR (English + Amharic via Tesseract.js).
- Edit the OCR text before saving.
- **Forgiving search** by name, card number, location, notes, or OCR text:
  case and punctuation are ignored, Amharic letters that sound the same are
  treated as equal, common Latin transliteration variants match (for example
  Mohammed/Mohamed, Tesfaye/Tesfay), partial names match, and small typing or
  OCR errors in longer words are tolerated. Best matches rank first and
  matched terms are highlighted.
- **Duplicate warning** when saving: if the same card number already exists,
  or a very similar name is already saved at the same location, the app shows
  the existing record and offers Save anyway / Update existing location /
  Cancel. The same name at a different location is not flagged, because
  different people can share a name.
- Records are stored in the browser's local storage on that device.
- **Amharic interface**: English / አማርኛ toggle at the top translates the
  whole UI; the choice is remembered on the device.
- **Photo thumbnail**: a compressed copy of the file-cover photo is saved
  with the record (on-device only) and shown in search results, so staff can
  visually confirm the right folder. It can be removed per record; if device
  storage fills up, records save without the photo and the app warns.
- **Backup / restore**: export a JSON backup (full restore, including
  photos) or a CSV list; import a JSON backup by merging (duplicates
  skipped) or replacing. ⚠️ A backup file contains the patient file index —
  store it safely, like a patient register.
- **Installable / offline (PWA)**: on the hosted HTTPS site, "Install app"
  adds it to the home screen; the app shell is cached so it opens offline.
  OCR still needs a connection the first time its library/language data
  loads.

## OCR test (10 December 2026)

Tested on an invented sample file cover (no real patient data) using the same
English + Amharic Tesseract setup:

- Clean printed sample: 92% confidence, every line read correctly, including
  the printed Amharic name.
- Smaller, tilted, compressed sample: 89% confidence, Amharic name still
  correct, but one card-number digit was wrong.

Conclusion: printed Amharic names are searchable, which supports the core
idea. Numbers are the weak point, so the check-and-correct step matters most
for card numbers. Handwriting and real clinic forms are still untested.

Known limits:

- Amharic OCR accuracy on real clinic forms is untested. Handwriting is likely to be poor.
- There is no sync, user account, or access control yet. Anyone with the
  unlocked phone can see the index — use device lock/PIN.
- Loading the OCR library and its language data needs an internet connection
  at least the first time; fully offline OCR is still a goal.
- The install icon is SVG; some older Android launchers prefer PNG icons.

## Try it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Use sample forms with invented names while testing.

## Sample data (100 invented patients)

- In the app: **Try with sample data → Load 100 sample patients**, then
  search. Sample records are flagged SAMPLE and **Clear sample data**
  removes only them, never real records.
- Or import `sample-patients.json` via Backup/restore.
- The list is deliberately messy, like real record keeping: missing card
  numbers and locations, duplicate names (different people), an exact
  duplicate, spelling/transliteration variants, Amharic-only and Latin-only
  names, inconsistent card formats, and OCR-like typos — to exercise fuzzy
  search and the duplicate warning.
- `sample-form.html` has printable invented file covers (clean, small-text,
  and tilted/messy) to photograph for OCR testing.

## Roadmap

- Test OCR on handwriting and real (blank/sample) clinic forms.
- Talk to clinic staff about how files are stored and found today.
- Make OCR work fully offline on low-cost Android phones.
- PNG install icons and a clinic pilot with sample forms.

## License

MIT
