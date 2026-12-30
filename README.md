# lenslogapp-site

Public website for [LensLog](https://lenslogapp.com) — a private,
on-device contact lens tracker for iPhone.

Static HTML, published via GitHub Pages at `lenslogapp.com`. The old address,
lenslog.codeshrew.com, forwards here from the `lenslog-site` repo.

- `index.html` — splash page
- `privacy/index.html` — privacy policy (source of truth:
  `docs/legal/privacy-policy.md` in the app repo; regenerate the body with
  pandoc when the policy changes)

- `support/`, `changelog/`, `404.html`
- `site.css`, `site.js`: shared by every page. Colors match the app's `IrisPalette.swift`.
  Pages link them with `?v=2`. Raise the number on every page when you change them, so
  returning visitors don't get the new page with the old styles.

## Beta button

Each page starts with `<html data-beta="closed">`. Change it to `open` on every page
when the public TestFlight link takes new testers again.

## Screens

`img/app/*.webp` are real captures of the app, light appearance, made-up sample data
only, resized to 640 px wide. The originals are in the app repo: `today-blue`,
`timeline`, `inventory` and `vision` from `docs/marketing/screenshots/6.9-inch/`, the
other seven from `docs/marketing/screenshots/website/`. They share one date (December 24,
Day 5 of 14), and the words on the page match it, so retake them as a set.

## Visit counts

Every page loads Umami's script to count visits. It has no cookies and only runs on the
live domain. The privacy policy says what it records, so change both together.

## License

Not open source — see [LICENSE](LICENSE). Third-party fonts are
under their own licenses; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
