# kindergarten-auringen.de

Website des Fördervereins der Montessori-Kindertagesstätte Auringen e.V. in Wiesbaden-Auringen.

## Stand

Entwurf. Suchmaschinen sind ausgesperrt, solange ENTWURF in src/layouts/Basis.astro auf true steht. Beim Veröffentlichen auch `vercel.json` löschen, denn die Datei sperrt zusätzlich das PDF.

## Entwicklung

Die Seite ist eine statische Astro-Seite. Voraussetzung ist pnpm.

```sh
pnpm install
pnpm dev
pnpm build
```

Die Texte der Unterseiten stehen in `src/pages/*.md` (Satzung, Impressum, Datenschutz). Die Startseite und die 404-Seite stehen in `src/pages/index.astro` und `src/pages/404.astro`.

## Hosting

Die Seite läuft bei Vercel. Jeder Merge auf `main` geht automatisch online.

## Domains

- `kindergarten-auringen.de` (Hauptadresse)
- `kindergartenauringen.de` (leitet auf die Hauptadresse weiter)

## Inhalte

- Mitgliedsantrag, [online ausfüllen](https://form.typeform.com/to/GYjZPiFt)
- Kurzadressen wie auf den gedruckten Formularen: `/antrag` öffnet den Papierantrag (`public/mitgliedsantrag.pdf`), `/anmeldung` den Online-Antrag
- Satzung, als Text und als PDF (`public/satzung.pdf`)

## Öffentliches Repo

Alles hier ist für jeden lesbar. Mitgliederdaten, private Adressen, Zugangsdaten und Fotos von Kindern gehören nicht hinein.

## Ändern per Telegram

Berechtigte Personen können die Seite über den Telegram-Bot @auringenbot ändern. Der Bot legt einen Entwurf auf einem Zweig `agent/kita-...` an und veröffentlicht erst nach ausdrücklichem Ja und grüner Prüfung "PR Build".
