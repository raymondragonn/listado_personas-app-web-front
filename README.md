# Listado-Personas

An Angular practice app to manage a list of people (first and last name), with login through Firebase Authentication and data stored in the Firebase Realtime Database.

**Category:** Personal · Learning project
**Status:** Completed
**Stack:** Angular 19 · TypeScript · Firebase Authentication · Firebase Realtime Database (REST) · Firebase Hosting

## Features

- Email and password login with Firebase Authentication; routes protected by a login guard.
- List, add, edit and delete people through a form (child routes `personas/agregar` and `personas/:id`).
- Data read and written through the Realtime Database REST API using the user's ID token.
- Services and dependency injection (`PersonasService`, `DataServices`, `LoggingService`) and a 404 error page.
- GitHub Actions workflows to deploy to Firebase Hosting on merge and preview on pull requests.

## Getting started

Requirements: Node.js and the Angular CLI 19. The Firebase project config is in `src/app/firebase.service.ts` and the database URL in `src/app/data.services.ts`; point them to your own Firebase project.

```bash
npm install
npm start          # ng serve, http://localhost:4200
npm run build      # production build into dist/listado-personas
firebase deploy    # optional, requires the Firebase CLI
```
