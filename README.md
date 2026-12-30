# Company search

Search 600 made-up companies by name, former name or number. Plain HTML, CSS and JavaScript; no build step.

- `search.js`: cleaning, spelling tolerance and ranking
- `app.js`: loading, filters and display
- `test.js`: search checks (`node test.js`)

Run locally: open `index.html`. The page reads `data.js`, a copy of `companies.csv`; regenerate it if the CSV changes.

Limits: searches in the browser, which suits 600 rows; a full registry would need a server-side search index.
