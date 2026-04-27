# random-quote

<p align="center">
  <img src="docs/screenshot.png" width="48%"/>
  <img src="docs/screenshot-2.png" width="48%"/>
</p>

small thing i made one evening. random quote shower with a quote-of-the-day mode.

mix of programming quotes and life quotes, around 30 of them, hardcoded in `quotes.js`. each one has whoever said it attached.

## what it does

- big "another one" button picks a quote at random
- small "today" button picks a deterministic one based on the date, so the same quote stays all day
- copy-to-clipboard for whichever quote is on screen

## the today math

nothing fancy, just enough to be stable per day:

```
dayHash = year * 366 + dayOfYear
index   = dayHash % quotes.length
```

same date, same index, same quote. midnight rolls over and you get a new one.

## how to run it

just open `index.html` in a browser. no build step, no server, no npm. three files plus the quotes file.

```
random-quote/
  index.html
  style.css
  app.js
  quotes.js
```

## adding more quotes

push another `{ t, a }` object onto the `QUOTES` array in `quotes.js`. that's it.

## license

released under PolyForm Noncommercial 1.0.0, see `LICENSE`. fine for personal use, not for resale.
