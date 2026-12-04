# Filmbewertungs-App

Eine Web-App, in der man Filme hinzufügen und bewerten kann.
Die Daten werden in Echtzeit mit Firebase gespeichert.

Dieses Projekt ist Teil meines Portfolios.
Mehr über mich und meine anderen Projekte: [Mein GitHub-Profil](https://github.com/richard-fullstack-dev)

## Live-Demo

https://movie-rating-app-b3988.web.app

## Wie es funktioniert

- Filme mit Titel, Genre, Jahr und Bild hinzufügen
- Filme mit Punkten (1–10) und Text bewerten
- Die Durchschnittsbewertung wird automatisch berechnet
- Alle Bewertungen eines Films anzeigen
- Responsive Design für Handy, Tablet und Desktop

## Technologien

- Angular 21 (Signals)
- TypeScript
- Firebase Realtime Database
- Firebase Hosting
- Bootstrap 5

## Technische Details

- Ein `MovieService` verbindet das Frontend mit Firebase.
- `onValue()` hört auf die Datenbank und meldet jede Änderung sofort an die App.
- Mit Angular Signals erscheinen neue Daten ohne Neuladen.

## Datenbankstruktur

![Datenbankstruktur](screenshots/database-structure.png)

## Sicherheitsregeln

Jeder kann Filme lesen und neue Filme oder Bewertungen hinzufügen.
Löschen ist nicht erlaubt.

```json
{
  "rules": {
    "movies": {
      ".read": true,
      "$movieId": {
        ".write": "newData.exists()"
      }
    }
  }
}
```

- `$movieId` steht für jeden Film in der Datenbank.
- `newData.exists()` bedeutet: Schreiben ist nur erlaubt, wenn danach noch Daten da sind. Deshalb kann man Filme hinzufügen, aber nicht löschen.

## Autor

Richard – [GitHub-Profil](https://github.com/richard-fullstack-dev)