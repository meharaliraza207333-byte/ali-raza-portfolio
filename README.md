# Ali Raza portfolio

Use Node.js 24, run `npm ci`, then `npm run dev`. Open http://localhost:3000. For production, run `npm run build` and `npm start`. The root index.html is a previous static version.
## Contact forms

Both forms post directly to [Basin](https://usebasin.com/llms.txt) at `https://usebasin.com/f/a88d52a0a69b`. The active Next.js component is `app/contact-form.tsx`. It sends FormData and shows the result inline. The previous static version in `index.html` uses a standard browser POST and follows Basin’s confirmation or redirect. Both work without any contact API route or environment variables.

To test, open the contact section, enter your name, an email you control and a clearly labeled test message, then click **Send message** once. The static form also needs a subject. Check the submission in the Basin dashboard and the notification inbox. If a notification is missing, check Basin’s spam folder and notification settings, then check the recipient’s spam folder.

Previously saved local messages remain in `.portfolio-data/contact.sqlite`. Use `npm run messages` to read that archive. New submissions go only to Basin.

## Portfolio content

Edit app/projects.ts to change projects, CV or social links. Project previews are in public/work. The artwork and portrait prompts are in [ARTWORK.md](ARTWORK.md).
