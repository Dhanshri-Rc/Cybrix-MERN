# Cybrix MERN

The two npm workspaces share one lockfile. Run commands in the extracted Cybrix-MERN root folder, alongside setup.mjs. You do not need separate installs inside frontend and backend.

## Windows quick start

Use Node.js 22 or 24 with npm, plus MongoDB Community Server running as a Windows service or an Atlas database. MongoDB Compass is an optional database viewer.

1. Extract the ZIP into a new folder. Open that folder in VS Code.
2. In the terminal run

       npm ci --no-audit --no-fund
       npm run setup

3. For a local MongoDB service the default URI is mongodb://127.0.0.1:27017/cybrix. For Atlas, change MONGO_URI in backend/.env before seeding. Use a dedicated database. Keep this file private.
4. Start the database, then run

       npm run seed
       npm run dev

5. Open http://127.0.0.1:5173 in your browser. The API health check is http://127.0.0.1:5000/api/health. Press Ctrl+C to stop the two servers.

## Admin and configuration

Open /login and choose the super admin role. Use ADMIN_EMAIL and ADMIN_PASSWORD from backend/.env. Setup generates random credentials once and leaves existing files unchanged. Seed creates an initial administrator only when the collection is empty. Editing the credentials in the file does not reset an existing database account.

Optional SMTP settings are in backend/.env. For the email and social links in the original design, copy frontend/.env.example to frontend/.env.local and enter the public values. Restart after changing configuration. Never put private credentials in VITE_ variables.

## Build and serve

Stop the development servers first. Run npm run build followed by npm start from the root. Express serves the built React website and API together at http://127.0.0.1:5000. No stale compiled frontend is bundled; run the build first.

## Project structure

- frontend/src/pages contains all 47 named page modules, grouped by feature. frontend/src/index.css contains the original stylesheet. The shared components, Tailwind theme and image files remain in frontend.
- frontend/src/App.jsx defines the React Router routes; main.jsx only mounts App. The compat directory contains React wrappers for links, images, navigation, lazy loading and asynchronous content.
- backend/src/server.js serves Express endpoints. The services use MongoDB via Mongoose. Passwords are hashed with bcrypt. JWT sessions expire after eight hours.
- MongoDB starts with the uploaded project's available About, FAQ and privacy preview text on first CMS access. The ZIP contained no exported Firebase records or storage objects. Real journal, conference, submission, user and other hosted records must be imported separately if they exist. No demo submissions or test accounts are included.
- The API accepts up to 15 MB of JSON per request, including encoded files. Configure SMTP and check delivery before launch. Review hosting, permissions, backups and data retention before collecting real manuscripts.

## JavaScript migration and homepage updates

All application and configuration TypeScript files have been converted to JavaScript or JSX. The frontend uses React, Vite and Tailwind CSS; the backend runs native Node.js ES modules with Express and Mongoose. Existing theme, branding and page content are retained. The homepage uses a local, silent 3.85-second H.264 loop of actual people moving in office footage, cropped from the earlier supplied video to exclude Cybrix graphics. It falls back to the existing static still image and respects reduced-motion preferences. The partner marquee uses the 26 institution logos already supplied in the project, displayed without cropping. Confirm actual institutional relationships before publishing. The included root package-lock.json was updated for JavaScript dependencies. Use npm ci at the root, not separate npm install commands. Private .env and backup files are excluded. Reuse your previous backend/.env privately if you want the same MongoDB database and admin; otherwise use npm run setup. Rotate previously exposed credentials.

Validation: source syntax and local import resolution, media and archive checks. Full npm installation and runtime testing require network access and a running MongoDB instance.

If the existing super admin cannot sign in, first ensure backend/.env points to your intended database, stop the servers, then run `npm run reset-admin` from the root. This explicitly changes the existing super admin credentials to match your private environment file and verifies them using the existing service; it does not delete any records. Do not run this unless you intend to change the super admin account.
