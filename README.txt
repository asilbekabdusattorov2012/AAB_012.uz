# AAB_012.uz — Asilbek Developer Portfolio

## Sayt havolasi
- GitHub Pages (bepul manzil): https://asilbekabdusattorov2012.github.io/AAB_012.uz/
- GitHub repo: https://github.com/asilbekabdusattorov2012/AAB_012.uz

ESLATMA: `AAB_012.uz` — saytning niki (brendi). GitHub Pages bepul manzilida u
`/AAB_012.uz/` ko'rinishida turadi. Haqiqiy `https://AAB_012.uz` domenini olish uchun
.uz domenini ro'yxatdan o'tkazish kerak (pullik), va domen nomida `_` belgisi bo'lmaydi
(masalan: `aab012.uz` yoki `aab-012.uz`). Domen olingach, GitHub Pages -> Custom domain
ga yozib ulanadi.

## 1. Saytni kompyuterda ochish
Bu oddiy HTML/CSS/JS sayt. Next.js, npm, database yoki `.env` KERAK EMAS.

Asosiy ish papkasi:
`C:\Users\Asliddin\Documents\Default Project\Asl.dev-Portfolio`

Variant A: `index.html` faylini ikki marta bosing — brauzerda ochiladi.
Variant B: VS Code'da papkani ochib, `index.html` ustiga o'ng tugma -> "Open with Live Server".
Variant C: Shu papkada terminal ochib:
  python -m http.server 8080
keyin brauzerda: http://localhost:8080

DIQQAT: `localhost:3000` ni ochmang — u boshqa Next.js loyihangiz (Default Project) va
u DATABASE_URL/AUTH_SECRET xatoligini beradi. Portfolio unga aloqasi yo'q.

## 2. Fayllar
- `index.html` — sahifa tuzilishi va matnlari
- `style.css` — dizayn
- `script.js` — yulduzlar, menyu, forma
- `config.js` — email, GitHub, Telegram va forma sozlamalari
- `README.txt` — shu qo'llanma
- `deploy.ps1` — Surge'ga qayta joylash (eski usul)
- `google-apps-script/Code.gs` — ixtiyoriy Google Sheets + Gmail skripti

## 3. Forma xabarlari Gmail'ga kelishi
Hozircha avtomatik yuborish uchun bitta kalit to'ldirilmagan, shuning uchun forma
email ilovangizni ochib beradi (xabar tayyor holda). Avtomatik Gmail'ga kelishi uchun:

1. https://web3forms.com/#start saytini oching.
2. "Create your form" -> `asilcikbro12@gmail.com` ni kiriting.
3. Gmail'ingizga kelgan xatdagi **Access Key** ni nusxalang.
4. `config.js` faylida `web3formsAccessKey: ""` qatoriga kalitni yozing:
   web3formsAccessKey: "SIZNING_ACCESS_KEY",
5. O'zgarishni GitHub'ga push qiling (5-bo'lim). 1-2 daqiqada sayt yangilanadi.

Shundan keyin forma to'g'ridan-to'g'ri Gmail'ingizga xabar yuboradi.
Gmail paroli yoki app password hech qachon kodga yozilmaydi.

## 4. Saytni o'zgartirish
- Matnlar: `index.html`
- Rang/dizayn: `style.css`
- Email/GitHub/Telegram: `config.js`
- Forma mantiqi: `script.js`
- Brend/nik: `index.html` ichida `AAB_012.uz` yozuvlarini qidirib almashtiring.

Faylni saqlab, brauzerda `index.html` ni yangilasangiz o'zgarish darhol ko'rinadi.

## 5. GitHub'ga yangilanishlarni yuklash
Repo: https://github.com/asilbekabdusattorov2012/AAB_012.uz

Eng oson yo'l — repo'ni bir marta kompyuterga klonlab, o'sha papkada ishlash:
  cd C:\Users\Asliddin\Desktop
  git clone https://github.com/asilbekabdusattorov2012/AAB_012.uz.git AAB_012.uz
  cd AAB_012.uz

Har o'zgarishdan keyin:
  git add .
  git commit -m "ozgartirish haqida qisqa izoh"
  git push

Agar mavjud papkada git sozlanmagan bo'lsa (birinchi marta):
  git init -b main
  git add .
  git commit -m "Portfolio sayt"
  git remote add origin https://github.com/asilbekabdusattorov2012/AAB_012.uz.git
  git push -u origin main

Git'ning asosiy buyruqlari:
  git status                  — qaysi fayllar o'zgarganini ko'rsatadi
  git add .                   — o'zgarishlarni yuklashga tayyorlaydi
  git commit -m "izoh"        — o'zgarishni saqlaydi
  git push                    — GitHub'ga yuboradi
  git log --oneline           — o'zgarishlar tarixini ko'rsatadi

## 6. GitHub Pages
- Repo -> Settings -> Pages -> Source: Deploy from a branch -> main -> / (root)
- Sayt manzili: https://asilbekabdusattorov2012.github.io/AAB_012.uz/
- `main` branchga har push qilinganda sayt 1-2 daqiqada o'zi yangilanadi.

## 7. Xavfsizlik
- Gmail parolingizni, Google hisob parolingizni yoki private key'ni kodga yozmang.
- Web3Forms access key frontendda turadi — bu normal, lekin Gmail paroli emas.
- Formada yashirin honeypot maydoni bor — oddiy botlar xabarni yubora olmaydi.
