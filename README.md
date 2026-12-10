# My First Project

A minimal static web page built with plain **HTML, CSS and JavaScript**. No frameworks, no
build tooling and no external dependencies.

## Preview

The page shows:

- A heading: **My First Project**
- A short paragraph describing the project
- A button that counts clicks and prints the count on the page

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup (heading, paragraph, button) |
| `styles.css` | Styling: centered card layout, dark theme, responsive sizing |
| `script.js` | Button click counter |

## Run it

Open `index.html` directly in any modern browser:

```
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

Optionally serve it locally:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Notes

- No build step and no npm dependencies.
- The layout is responsive and the button is keyboard accessible (`:focus-visible`).
- The click counter uses `aria-live` so screen readers announce the result.
