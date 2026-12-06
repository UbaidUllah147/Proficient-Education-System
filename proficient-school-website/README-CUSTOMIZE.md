# Proficient School & College Website — Quick Customization Guide

Your complete **Sky-Blue** institutional website is ready inside `proficient-school-website/`.
Just double-click `index.html` to open it in any browser (Chrome, Edge, Safari, mobile).

## How to Replace With Your Exact Facebook Logo, Photos & Videos

1. **School Logo (`assets/logo.jpg`)**
   - Save your official logo from `https://www.facebook.com/TheProficients` as `assets/logo.jpg` (overwrite the existing file). It updates automatically in the header, mobile drawer, footer, and browser tab icon!

2. **Campus Photos (`assets/`)**
   - `assets/hero-campus.jpg` — Main campus exterior photo
   - `assets/hero-lab.jpg` — Science & Computer Lab photo
   - `assets/montessori-room.jpg` — Montessori / Early Years classroom photo
   - `assets/achievers-awards.jpg` — Prize distribution / High achievers photo
   - Replace any image with your own school photo using the same filename, or add new `<div class="gallery-item">` cards inside `index.html`.

3. **Adding Local School Videos (MP4)**
   - Put any school video `.mp4` in `assets/` (for example `assets/campus-tour.mp4`) and replace the Facebook video link inside `js/main.js` or embed a `<video controls src="assets/campus-tour.mp4">` inside the gallery modal.

4. **Update Contact Phone, WhatsApp, Email & Campus Addresses**
   - Open `index.html` in Notepad / VS Code and find & replace:
     - `+92 300 0000000` / `923000000000` → your real school phone & WhatsApp number
     - `info@proficientschool.edu.pk` → your official school email
     - Campus addresses & Principal's name in the `#about` and `#campuses` sections.
