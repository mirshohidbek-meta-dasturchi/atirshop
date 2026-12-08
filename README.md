# Atirshop
## 1. Kompyuterda ishga tushirish
Node.js 18+ o‘rnating. `.env.example` nusxasini `.env` qilib to‘ldiring, so‘ng: `npx vercel dev` (index.html ni shunchaki ochsangiz, buyurtma yuborilmaydi).
## 2. Telegram bot
1. @BotFather ga `/newbot` yozing — u **bot tokenini** beradi.
2. Yangi botingizga `/start` yuboring.
3. Brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching: `chat.id` — bu **Chat ID**. Guruh uchun botni guruhga qo‘shib, `/start@bot_nomi` yozing.
## 3. GitHub
GitHub’da bo‘sh repository yarating, loyiha papkasida:
```
git init
git add .
git commit -m "Atirshop"
git branch -M main
git remote add origin https://github.com/USER/atirshop.git
git push -u origin main
```
## 4. Vercel
vercel.com → Add New → Project → repositoryni tanlang (Framework: Other) → Deploy.
Settings → Environment Variables:
- `TELEGRAM_BOT_TOKEN` = bot tokeni
- `TELEGRAM_CHAT_ID` = chat ID

Keyin Deployments → ⋯ → **Redeploy**. Tokenni hech qachon kodga yoki GitHub’ga yozmang.
## 5. Tekshirish
Saytda mahsulot qo‘shib buyurtma bering. Botga xabar kelishi kerak. Kelmasa: Vercel Logs, token, chat ID va `/start` ni tekshiring.
## Narx va ma’lumotlar
`catalog.js` ichida, `const list=...` qatoridan keyin yozing, masalan:
```
Object.assign(list[0],{prices:{100:500000},old:{100:600000},isNew:true,note:'Tavsif'});
```
`sizes` — mavjud hajmlar (standart 30/50/75/100 taxminiy, tekshiring). `check:true` — nomini tasdiqlash kerak. Aloqa ma’lumotlari: `script.js` footer qismi.
## Hali yo‘q
Ro‘yxatdan o‘tish/kirish, mijoz sharhlari, hid notalari va tavsiflar, Netlify varianti. So‘rov cheklovi oddiy (bitta server nusxasi doirasida).
