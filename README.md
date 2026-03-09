# MISS WALTER - Static Birthday Surprise Website

## Run locally
1. Open `index.html` directly in a browser, or
2. Serve with a static server from this folder (`python3 -m http.server` etc.)

## Deploy on GitHub Pages
1. Push this folder to a GitHub repository.
2. In GitHub repo settings, open `Pages`.
3. Set source to deploy from the root branch (or `/docs` if you move files).
4. Save. The site will publish as static files with no backend changes.

## Replace images
- All placeholder images are in `assets/images/`.
- Replace files while keeping names, or update paths in HTML files.
- Memory images used in `memories-secret.html` are `memory-1.svg` ... `memory-8.svg`.

## Change password (Memory Lane gate)
- File: `assets/js/memory-gate.js`
- Edit `MEMORY_PASSWORD`.

## Change quiz answers/questions
- File: `assets/js/quiz.js`
- Edit `QUIZ_QUESTIONS`.
- Each question has `answer` as the correct option index.

## Edit personalized messages
- File: `assets/js/main.js`
- Edit `MESSAGES_DATA` array.

## Change hidden gift link
- File: `prize.html`
- Update the `Open Your Real Gift` button href (`href="#"`).

## Fast customization map
- Age and friend name: `assets/js/main.js` -> `SITE_CONFIG`.
- Shop toasts: `assets/js/main.js` -> `SHOP_TOASTS`.
- Certificate/news content: `index.html`.
