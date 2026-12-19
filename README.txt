# Asl.dev — Developer Portfolio

## Sayt havolalari
- Rasmiy (GitHub Pages): https://asilbekabdusattorov2012.github.io/asl-dev-portfolio/
- GitHub repo: https://github.com/asilbekabdusattorov2012/asl-dev-portfolio
- Eski Surge havolasi: https://asl-dev-portfolio.surge.sh (hozir email tasdiq kutayotgani uchun pauzada)

## 1. Saytni kompyuterda ochish (eng oson)
Bu oddiy HTML/CSS/JS sayt. Next.js, npm, database yoki `.env` KERAK EMAS.

Variant A: `index.html` faylini ikki marta bosing — brauzerda ochiladi.
Variant B: Desktop'dagi `Asl.dev Sayt` yorlig'ini bosing.
Variant C: VS Code'da papkani ochib, `index.html` ustiga o'ng tugma -> "Open with Live Server".
Variant D: Shu papkada terminal ochib:
  python -m http.server 8080
keyin brauzerda: http://localhost:8080

DIQQAT: `localhost:3000` ni ochmang — u boshqa Next.js loyihangiz (Default Project) va
u DATABASE_URL/AUTH_SECRET xatoligini beradi. Portfolio unga aloqasi yo'q.

## 2. Fayllar
- `index.html` — sahifa tuzilishi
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
Asosiy ish papkasi: `C:\Users\Asliddin\Desktop\Asl.dev-Portfolio`
- Matnlarni o'zgartirish: `index.html`
- Rang/dizayn: `style.css`
- Email/GitHub/Telegram: `config.js`
- Forma mantiqi: `script.js`

Faylni saqlab, brauzerda `index.html` ni yangilasangiz o'zgarish darhol ko'rinadi.

## 5. GitHub'ga yangilanishlarni yuklash
Repo allaqachon yaratilgan va sayt yuklangan. Har o'zgarishdan keyin shu papkada:

  cd C:\Users\Asliddin\Desktop\Asl.dev-Portfolio
  git add .
  git commit -m "ozgartirish haqida qisqa izoh"
  git push

1-2 daqiqadan keyin GitHub Pages sayti avtomatik yangilanadi:
https://asilbekabdusattorov2012.github.io/asl-dev-portfolio/

Birinchi marta sozlash (agar boshqa kompyuterda kerak bo'lsa):
  git init -b main
  git add .
  git commit -m "Portfolio sayt"
  git remote add origin https://github.com/asilbekabdusattorov2012/asl-dev-portfolio.git
  git push -u origin main

Git'ning asosiy buyruqlari:
  git status                  — qaysi fayllar o'zgarganini ko'rsatadi
  git add .                   — barcha o'zgarishlarni yuklashga tayyorlaydi
  git commit -m "izoh"        — o'zgarishni saqlaydi (tarixga yozadi)
  git push                    — GitHub'ga yuboradi
  git log --oneline           — o'zgarishlar tarixini ko'rsatadi

## 6. GitHub Pages
Sayt GitHub Pages orqali bepul joylashgan:
- Repo -> Settings -> Pages -> Source: Deploy from a branch -> main -> / (root)
- Sayt manzili: https://asilbekabdusattorov2012.github.io/asl-dev-portfolio/
- `main` branchga har push qilinganda sayt o'zi qayta build bo'ladi.

## 7. Xavfsizlik
- Gmail parolingizni, Google hisob parolingizni yoki private key'ni kodga yozmang.
- Web3Forms access key ommaviy (frontendda turadi) — bu normal, lekin Gmail paroli emas.
- Formada yashirin honeypot maydoni bor — oddiy botlar xabarni yubora olmaydi.
