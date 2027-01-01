# Chizmachilik, 8-sinf — interaktiv o‘quv qo‘llanma (muqova va mundarija)

Sayt: https://avazshukurov1986-ctrl.github.io/muqova-chizmachilik/

Asl nusxa: https://jorayevagulnoza191-rgb.github.io/muqova-chizmachilik/muqova-chizmachilik.html
Bu versiya shu asosda qayta ishlangan.

## Nimalar o‘zgardi

- **Yengil bo‘ldi.** Asl fayl 6,8 MB edi, chunki barcha rasm, video va shrift HTML ichiga joylangan edi. Endi ular `assets/` papkasida alohida turadi va WebP formatiga siqilgan. Birinchi ochilishda taxminan 0,9 MB yuklanadi, keyingi ochilishlarda brauzer keshidan olinadi.
- **QR kod yangi manzilga olib boradi** (muqovadagi kichik QR ham, kattalashtirilgani ham).
- **Mavzu qidiruvi.** Mundarijadagi 🔍 tugmasi yoki klaviaturadagi `/` tugmasi bosilsa, 34 mavzuning to‘liq ro‘yxati ochiladi. Nomi yoki raqami bo‘yicha qidirish mumkin.
- **Ochilgan mavzular ✓ bilan belgilanadi.** «Davom ettirish» tugmasi oxirgi ochilgan mavzuga qaytaradi. Bu ma’lumot faqat o‘quvchining qurilmasida saqlanadi.
- **↗ tugmasi** mavzuni yangi oynada ochadi. Kamera (AR) ichki oynada ishlamasa, shu yordam beradi.
- **Offline ishlash va ilova sifatida o‘rnatish.** Internet bo‘lmasa ham muqova va mundarija ochiladi. Telefonda ilova qilib o‘rnatsa bo‘ladi: «Bosh ekranga qo‘shish».
- **Telegram va boshqa joylarda havola yuborilganda** chiroyli ko‘rinish chiqadi (`assets/og.jpg`).
- **O‘zbek imlosi:** o‘, g‘ harflari uchun ‘ belgisi, tutuq belgisi uchun ’ ishlatildi.
- Eski `muqova-chizmachilik.html` manzili ham ishlaydi, u yangi sahifaga yo‘naltiradi.

## Mavzu havolasini o‘zgartirish

`index.html` faylidan kerakli mavzuni qidiring, masalan `data-n="12"`. Uning `href="..."` qismini yangi manzilga almashtiring:

```html
<a class="kn" href="https://.../mavzu12.html" data-n="12" ...><span>Proyeksiyalash usullari...</span></a>
```

Hozir mavzu sahifalari asl muallifning (jorayevagulnoza191-rgb) GitHub Pages saytida turibdi.

## Faylni yangilagandan keyin

Rasm yoki videoni almashtirsangiz, `sw.js` faylidagi `V='chz8-v1'` qatoridagi raqamni oshiring (`chz8-v2`). Aks holda ba’zi telefonlar eski nusxani ko‘rsatishda davom etadi.
