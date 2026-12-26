# How to Add Real Software Engineering Resources

1. **PDFs / PPTs (Syllabus, PYQs, Notes, Teacher Docs)**
   - Create folder: `public/files/se/`
   - Drop your compressed PDFs (e.g., `syllabus.pdf`, `pyq-2024.pdf`, `handwritten-full.pdf`).
   - Open `src/data/software-engineering/resources.json`.
   - Set `"fileUrl": "/files/se/pyq-2024.pdf"`, add `"sizeLabel": "3.2 MB"`, and change `"isPlaceholder": false` (or delete the field).
   - For heavy PDFs (>15 MB), upload them to **Cloudflare R2** or a public CDN and paste the HTTPS link into `fileUrl`.

2. **YouTube One-Shot Videos**
   - Open `src/data/software-engineering/videos.json`.
   - Copy the 11-character ID from any YouTube URL (`https://www.youtube.com/watch?v=THIS_PART_ID`).
   - Paste it into `"youtubeId": "THIS_PART_ID"`, update `"channel"` & `"duration"`, and set `"isPlaceholder": false`.

3. **Adding Another Subject Later (DBMS, CN, OS, etc.)**
   - Copy `src/data/software-engineering/` to `src/data/<new-slug>/`.
   - Add its entry in `src/data/subjects.ts` with `status: "live"`.
   - Register it in `src/data/index.ts`. No new UI code needed!
