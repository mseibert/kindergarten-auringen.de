# kindergarten-auringen.de

Website des Fördervereins der Montessori-Kindertagesstätte Auringen e.V. in Wiesbaden-Auringen.

## Stand

Entwurf. Suchmaschinen sind ausgesperrt, solange ENTWURF in src/layouts/Basis.astro auf true steht.

## Entwicklung

Die Seite ist eine statische Astro-Seite. Voraussetzung ist pnpm.

```sh
pnpm install
pnpm dev
pnpm build
```

Die Texte der Unterseiten stehen in `src/pages/*.md` (Satzung, Impressum, Datenschutz). Die Startseite und die 404-Seite stehen in `src/pages/index.astro` und `src/pages/404.astro`.

## Domains

- `kindergarten-auringen.de` (Hauptadresse)
- `kindergartenauringen.de` (soll auf die Hauptadresse weiterleiten)

## Inhalte

Geplant sind mindestens die drei Dinge, auf die die Formulare des Vereins verweisen:

- Mitgliedsantrag, [online ausfüllen](https://form.typeform.com/to/GYjZPiFt)
- Anmeldung
- Satzung

## Öffentliches Repo

Alles hier ist für jeden lesbar. Mitgliederdaten, private Adressen, Zugangsdaten und Fotos von Kindern gehören nicht hinein.
