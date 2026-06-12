# be-valentine

A cute romantic static website with a less boring "Will you be my Valentine?" flow.

## What it does

- `No` changes into softer, increasingly dramatic answers and starts running away.
- `No` stays inside the button area and avoids overlapping text or `Yes`.
- The background has a soft animated glow and floating particles inspired by `Chychyndr/love-letter`.
- The background becomes more cinematic after every refusal.
- `Yes` grows strongly after every refusal and gets a soft screen-sized glow.
- Once `Yes` is full-screen, it is the only possible answer.
- After `Yes`, a neat letter scene appears with a sweet final message.
- The final screen can be closed with `Close` or `Esc`.

## How to run

Open `index.html` in a browser.

For a local server on Windows 11:

```powershell
cd be-valentine
uv run python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Files

- `index.html` — page structure
- `styles.css` — design and animations
- `script.js` — button logic, full-screen Yes state, final scene
- `favicon.svg` — tab icon
