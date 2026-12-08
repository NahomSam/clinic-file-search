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

- Add a file record with a name, physical location, and notes.
- Attach a photo and run browser-based OCR (English + Amharic via Tesseract.js).
- Edit the OCR text before saving.
- Search saved records by name, location, notes, or OCR text.
- Records are stored in the browser's local storage on that device.

Known limits:

- Amharic OCR accuracy on real clinic forms is untested. Handwriting is likely to be poor.
- Photos are not stored, only the text index, to keep the prototype small.
- There is no backup, sync, user account, or access control yet.
- Loading the OCR library currently needs an internet connection; the goal is fully offline use.

## Try it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Use sample forms with invented names while testing.

## Roadmap

- Test OCR accuracy on printed Amharic and English sample forms.
- Talk to clinic staff about how files are stored and found today.
- Make the tool work fully offline on low-cost Android phones.
- Add backup/export that clinics control.
- Add a simple Amharic interface.

## License

MIT
