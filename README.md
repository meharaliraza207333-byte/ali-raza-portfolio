# Ali Raza portfolio

[View the portfolio](https://meharaliraza207333-byte.github.io/ali-raza-portfolio/)

Use Node.js 24, run `npm ci`, then `npm run dev`. Open http://localhost:3000. For a production server at the domain root, run `npm run build` and `npm start`.

## Publishing

GitHub Actions builds the same Next.js app on every push to `main` and publishes the contents of `out/` to GitHub Pages. The workflow sets `NEXT_PUBLIC_BASE_PATH=/ali-raza-portfolio` for the static export. Leave this variable unset on Vercel and in local development.

## Contact form

`app/contact-form.tsx` posts directly to [Basin](https://usebasin.com/llms.txt) at `https://usebasin.com/f/a88d52a0a69b`. It sends FormData and shows the result inline without a contact API route or credentials.

To test, open the contact section, enter your name, an email you control and a clearly labeled test message, then click **Send message** once. Check the submission in the Basin dashboard and the notification inbox. If a notification is missing, check Basin’s spam folder and notification settings, then check the recipient’s spam folder.

Previously saved local messages remain in `.portfolio-data/contact.sqlite`. Use `npm run messages` to read that archive. New submissions go only to Basin.

## Portfolio content

Edit app/projects.ts to change projects, CV or social links. Project previews are in public/work. The artwork and portrait prompts are in [ARTWORK.md](ARTWORK.md).
