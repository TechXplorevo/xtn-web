# XTN Website — VPS Deployment + Admin CMS

This package contains the complete XTN website, including real media assets,
the business-profile verification meta tag, and a secured Admin page for
adding client logos and UGC videos in the future.

## Requirements

- Node.js 18 or newer
- A VPS with HTTPS enabled for the production domain
- No `npm install` is required; `server.js` uses only Node.js built-ins.

## Start the website

Set the admin credentials only on the VPS. Do not commit the password to Git.

```bash
cd /path/to/xtn-website
ADMIN_USERNAME="ceo@xplorevo.tech" \
ADMIN_PASSWORD="REPLACE_WITH_YOUR_ADMIN_PASSWORD" \
PORT=3000 \
node server.js
```

Then open:

- Website: `http://YOUR_SERVER_IP:3000/`
- Admin: `http://YOUR_SERVER_IP:3000/admin.html`

For production, run the Node server behind Nginx/Apache with HTTPS and keep it
alive with PM2 or systemd.

Example PM2 start:

```bash
ADMIN_USERNAME="ceo@xplorevo.tech" \
ADMIN_PASSWORD="REPLACE_WITH_YOUR_ADMIN_PASSWORD" \
PORT=3000 \
pm2 start server.js --name xtn-website
pm2 save
```

## Admin features

After login, the Admin page can:

- Add a client name, website URL and uploaded logo image or logo URL.
- Add UGC by uploading an MP4/WEBM/MOV video or by providing a video URL.
- Delete admin-added clients and UGC items.
- Changes appear on the homepage immediately; no code edit or redeploy needed.

Admin-added records are stored in `data/cms.json`. Uploaded files are stored in
`uploads/clients/` and `uploads/ugc/`. Back up the `data/` and `uploads/`
folders together.

## Security notes

- Admin authentication is checked on the server; the password is not embedded
  in the browser code.
- Sessions use an HttpOnly cookie and expire after 8 hours.
- Login attempts are rate-limited.
- Always use HTTPS in production so the login and session cookie are encrypted.
- GitHub Pages is static hosting, so the Admin API cannot run there. Use this
  VPS Node server for admin uploads.
