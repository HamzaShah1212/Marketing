# Hostinger image uploads — app-folder storage

## Storage structure

Uploads ab original `Marketing-main` ki tarah app root ke andar save hoti hain:

- `uploads/tasks`
- `uploads/chat`
- `uploads/projects`
- `uploads/client-reports`

Naya code `UPLOADS_DIR` environment variable use nahi karta.

## Deploy se pehle backup

1. Hostinger **File Manager** mein purana app `uploads` folder backup lein.
2. Naya code deploy/restart karein.
3. Backup ke andar ke `tasks`, `chat`, `projects`, aur `client-reports` folders ko deploy ki
   `uploads` directory mein restore karein.
4. Deploy ke baad purani images aur nayi file upload dono verify karein.

**Warning:** Redeploy karte waqt app-root uploads replace ho sakti hain, is liye
har deployment se pehle backup lena zaroori hai.

## Code changes kahan hue

Changes **current Next.js project folder** mein kiye gaye:

`/home/dollor/Desktop/Taskmangent`

Yeh nested `Marketing-main/` copy ya alag PHP project
`/home/dollor/Desktop/TaskMangement` nahi hai. Upload storage ka shared helper
`src/lib/uploads.ts` hai. Task, chat, aur project upload/read routes is helper ko
use karte hain. Client report images bhi `uploads/client-reports` mein save hoti
hain; client share link sirf published report ki attached images dikhata hai.
Hostinger configuration steps `HOSTINGER_DEPLOY.md` mein bhi hain.

Code yahan update hua hai; Hostinger environment variable set karna, files copy
karna, aur GitHub par push/redeploy karna abhi baqi hai.
