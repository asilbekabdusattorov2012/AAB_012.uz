# Asl.dev — Developer Portfolio

## 1. Saytni ochish (eng oson)
Bu oddiy HTML/CSS/JS sayt. Next.js, npm, database yoki `.env` KERAK EMAS.

Variant A: `index.html` faylini ikki marta bosing — brauzerda ochiladi.
Variant B: Desktop'dagi `Asl.dev Sayt` yorlig'ini bosing.
Variant C: VS Code'da papkani ochib, `index.html` ustiga o'ng tugma -> "Open with Live Server".
Variant D: Shu papkada terminal ochib:
  python -m http.server 8080
keyin brauzerda: http://localhost:8080

DIQQAT: `localhost:3000` ni ochmang — u boshqa Next.js loyihangiz (Default Project) va
u DATABASE_URL/AUTH_SECRET xatoligini beradi. Portfolio unga aloqasi yo'q.

Internetdagi havola: https://asl-dev-portfolio.surge.sh

## 2. Fayllar
- `index.html` — sahifa tuzilishi
- `style.css` — dizayn
- `script.js` — yulduzlar, menyu, forma
- `config.js` — email, GitHub, Telegram va forma sozlamalari
- `deploy.ps1` — Surge'ga qayta joylash skripti
- `google-apps-script/Code.gs` — ixtiyoriy Google Sheets + Gmail skripti

## 3. Forma xabarlari Gmail'ga kelishi
Hozircha avtomatik yuborish uchun bitta kalit to'ldirilmagan, shuning uchun forma
email ilovangizni ochib beradi (xabar tayyor holda). Avtomatik Gmail'ga kelishi uchun:

1. https://web3forms.com/#start saytini oching.
2. "Create your form" -> `asilcikbro12@gmail.com` ni kiriting.
3. Gmail'ingizga kelgan xatdagi **Access Key** ni nusxalang.
4. `config.js` faylida `web3formsAccessKey: ""` qatoriga kalitni yozing:
   web3formsAccessKey: "SIZNING_ACCESS_KEY",
5. Saytni yangilang (4-bo'limdagi deploy yoki GitHub Pages).

Shundan keyin forma to'g'ridan-to'g'ri Gmail'ingizga xabar yuboradi.
Gmail paroli yoki app password hech qachon kodga yozilmaydi.

## 4. Surge'ga qayta joylash
Shu papkada PowerShell ochib:
  powershell -ExecutionPolicy Bypass -File deploy.ps1
yoki:
  npx --yes surge . asl-dev-portfolio.surge.sh

## 5. GitHub'ga yuklash (birinchi marta)
1. https://github.com/new ga kiring.
2. Repository name: `asl-dev-portfolio`, Public tanlang, "Add a README" belgilamang.
3. "Create repository" bosing.
4. Shu papkada PowerShell/terminal ochib, quyidagilarni ketma-ket bajaring:

  git init -b main
  git add .
  git commit -m "Portfolio sayt"
  git remote add origin https://github.com/asilbekabdusattorov2012/asl-dev-portfolio.git
  git push -u origin main

Birinchi push'da brauzer ochilib GitHub'ga kirishni so'raydi — ruxsat bering.
(Keyingi o'zgarishlardan keyin faqat: git add . ; git commit -m "ozgartirish" ; git push)

Agar kompyuterda allaqachon git repo tayyorlangan bo'lsa, faqat oxirgi 2 qatorni ishlatasiz:
  git remote add origin https://github.com/asilbekabdusattorov2012/asl-dev-portfolio.git
  git push -u origin main

## 6. GitHub Pages orqali bepul internetga chiqarish
1. GitHub'dagi repo sahifasida Settings -> Pages ga kiring.
2. Source: "Deploy from a branch".
3. Branch: `main`, papka: `/ (root)` -> Save.
4. 1-2 daqiqadan keyin sayt manzili:
   https://asilbekabdusattorov2012.github.io/asl-dev-portfolio/
   (repo nomi boshqacha bo'lsa, oxirgi qismi ham shunga mos bo'ladi)
