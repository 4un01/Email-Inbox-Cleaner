# Inbox Cleaner

Find out who is filling your Gmail inbox, then move all of their emails to the Bin in a few clicks.

## What it does

1. You connect your Gmail account with an app password.
2. The app scans your inbox and shows the 5 senders who have sent you the most emails.
3. You tick the senders you want gone and press Delete.
4. Every email from those senders is moved to Gmail's Bin.

Nothing is permanently deleted. Gmail empties the Bin after 30 days, so anything moved by mistake can be restored from there. Starred emails are always skipped.

## How it works

The app talks to Gmail's mail server over **IMAP** (Internet Message Access Protocol), the same standard that email apps like Thunderbird and Apple Mail use. I chose IMAP over the Gmail API because it is a standard most email providers support, so the app can be extended to other providers later.

```
React (browser) → Express (your computer) → Gmail's IMAP server
```

- The scan only fetches each email's sender, not the email itself.
- The Bin folder is found by its IMAP special-use flag (`\Trash`), so it works whether your Gmail calls it "Bin" or "Trash".
- Emails are moved by UID (a permanent ID) rather than by position, so the right emails are moved even if the inbox changes during a clean.

## Privacy and security

- **Nothing is stored.** There is no database. Your email address and app password only live in the page's memory while it is open, and are sent to your own local server with each request. Refreshing the page clears them.
- **Runs on your own computer.** The server only listens on `127.0.0.1`, so nobody else on your network can open your copy.
- **Passwords are never logged.**
- **Input is validated on the server** before anything is sent to Gmail.
- **You can revoke access at any time** by deleting the app password in your Google account.

## Requirements

- [Node.js](https://nodejs.org/) 20.11 or newer
- [Git](https://git-scm.com/)
- A Gmail account with 2-Step Verification turned on

## Get a Gmail app password

An app password is a separate 16-letter password that lets an app sign in to your Gmail. It is not your normal Google password.

1. Turn on 2-Step Verification in your Google account.
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
3. Enter a name for the app password and click **Create**. The name is just a label for you, e.g. "Inbox Cleaner".
4. Copy the 16-letter password straight away. If you close the window too early, you will need to create a new one.

## Run it

```bash
git clone https://github.com/4un01/email-inbox-cleaner.git
cd email-inbox-cleaner
npm run setup
npm start
```

Then open **http://localhost:8000**.

- `npm run setup` installs everything. You only need to run it once.
- `npm start` builds the app and starts it. Use this every time you want to clean your inbox.

## Development

Run the server and the React app separately, so changes show up straight away.

Create `server/.env` containing:

```
PORT=8000
```

Then, in two terminals:

```bash
cd server && npm run dev
```

```bash
cd client && npm run dev
```

Open **http://localhost:5173**. Vite forwards `/api` requests to the server on port 8000.

## Limitations

- **Gmail only for now.** Outlook and Hotmail no longer allow app passwords, so they need "Sign in with Microsoft" (OAuth) instead.
- **Groups by exact address.** Companies that send from several addresses (for example AliExpress) show up as separate senders.

## Roadmap

- Sign in with Google and Microsoft (OAuth), adding Outlook and Hotmail support
- Group senders by company domain
- Filters: older than a date, unread only, a whole domain
- Unsubscribe links for genuine senders
- Saved rules ("always clear these senders")

## Tech stack

- **Frontend:** React, Vite, CSS Modules
- **Backend:** Node.js, Express
- **Email:** [imapflow](https://github.com/postalsys/imapflow)