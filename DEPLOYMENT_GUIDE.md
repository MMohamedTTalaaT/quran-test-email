# دليل رفع المشروع على Render (مجاناً)

## الملفات المعدّلة

| الملف | التعديل |
|-------|---------|
| `artifacts/api-server/src/routes/register.ts` | **جديد** — route لاستقبال الفورم وإرسال إيميل |
| `artifacts/api-server/src/routes/index.ts` | أضف `registerRouter` |
| `artifacts/quran-teachers-training/src/App.tsx` | بدّل `setTimeout` بـ `fetch("/api/register")` |

---

## خطوة 1 — تثبيت nodemailer في الـ api-server

```bash
cd artifacts/api-server
pnpm add nodemailer
pnpm add -D @types/nodemailer
```

---

## خطوة 2 — Gmail App Password

1. روح **myaccount.google.com**
2. **Security** → **2-Step Verification** (لازم تكون مفعّلة)
3. **App passwords** → اختر **Mail** → **Other** → اكتب "Dream Academy"
4. انسخ الـ 16-character password

---

## خطوة 3 — رفع الكود على GitHub

```bash
git add .
git commit -m "feat: add email registration endpoint"
git push origin main
```

---

## خطوة 4 — نشر الـ Backend على Render

1. روح **render.com** وعمل حساب مجاني
2. **New → Web Service**
3. وصّله بـ GitHub repo بتاعك
4. اختر الـ repo واملأ:
   - **Root Directory:** `artifacts/api-server`
   - **Build Command:** `pnpm install && pnpm run build`
   - **Start Command:** `pnpm run start`
5. في **Environment Variables** اضف:
   ```
   GMAIL_USER      = your-sending-gmail@gmail.com
   GMAIL_APP_PASS  = xxxx xxxx xxxx xxxx
   RECIPIENT_EMAIL = Abeermahmoudameen1919@Gmail.com
   DATABASE_URL    = (Postgres connection string)
   ```
6. اضغط **Deploy**
7. انسخ الـ URL بتاع الـ service (مثل: `https://dream-api.onrender.com`)

---

## خطوة 5 — نشر الـ Frontend على Netlify أو Vercel

### Netlify (الأسهل):
1. روح **netlify.com** وعمل حساب مجاني
2. **Add new site → Import from Git**
3. اختر الـ repo
4. اضبط:
   - **Base directory:** `artifacts/quran-teachers-training`
   - **Build command:** `pnpm install && pnpm run build`
   - **Publish directory:** `artifacts/quran-teachers-training/dist`
5. في **Environment Variables** اضف:
   ```
   VITE_API_URL = https://dream-api.onrender.com
   ```
6. اضغط **Deploy**

---

## خطوة 6 — ربط الفرونت بالباك

في `App.tsx` غيّر الـ fetch لو احتجت:
```typescript
const res = await fetch(`${import.meta.env.VITE_API_URL ?? ""}/api/register`, {
```

أو اضبط Netlify **Redirects** في ملف `public/_redirects`:
```
/api/*  https://dream-api.onrender.com/api/:splat  200
```
ده بيخلي `/api/register` يروح تلقائي للـ backend.

---

## الخلاصة

- ✅ الفورم يبعت البيانات POST لـ `/api/register`
- ✅ السيرفر يبعت إيميل HTML جميل على `Abeermahmoudameen1919@Gmail.com`
- ✅ لو نجح → رسالة نجاح للمستخدم
- ✅ لو فشل → رسالة خطأ واضحة
