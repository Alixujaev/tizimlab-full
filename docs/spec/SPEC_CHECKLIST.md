[x] |[x] |[x] |[x] |[x] |[x] |# SPEC_CHECKLIST — barcha tekshiriladigan talablar

"Hech narsa tushib qolmasin" kafolati. Har qator — bitta tekshiriladigan talab.

- **Holat:** `[ ]` boshlanmagan · `[~]` jarayonda · `[x]` kod + test bor.
- **Faza:** P1 poydevor · P2 auth/users/companies/permissions · P3 substances · P4 samples/registry · P5 files+protocols ·
  P6 notifications+dashboard · P7 reagents · P8 temperature · P9 stability+job · P10 audit/activity · P11 telegram · P12 E2E/xavfsizlik/deploy/ETL.
- **Manba:** `docs/spec/<fayl> §<bo'lim>` yoki `DECISIONS.md D-NN`. Noaniq joylar `OPEN_QUESTIONS.md` dagi `Q-NN` ga havola qilingan.
- Qator faqat spec yoki DECISIONS'da yozilgan narsani ifodalaydi. Yangi talab qo'shilsa — avval spec/DECISIONS yangilanadi.

## ROLE — Rollar va ruxsat matritsasi

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-ROLE-01 | Tizimda aynan 6 ta rol mavjud: `super_admin`, `kontrolyor`, `chemist`, `lab_head`, `director`, `admin`. | 01-roles §1 | P2 | [x] |
| R-ROLE-02 | `super_admin` hech qaysi kompaniyaga bog'lanmagan (`company_id = null`). | 01-roles §1 | P2 | [x] |
| R-ROLE-03 | `super_admin` dan boshqa barcha rollar bitta kompaniyaga bog'langan (`company_id` majburiy). | 01-roles §1, 02 §2 | P2 | [x] |
| R-ROLE-04 | `super_admin` oddiy ish oqimlarida (namuna, protokol va h.k.) qatnashmaydi — kompaniya ichidagi modul endpointlari unga yopiq. | 01-roles §1 | P2 | [x] |
| R-ROLE-05 | `super_admin` interfeysi butunlay boshqacha: faqat **Kompaniyalar** va **Audit jurnali** sahifalarini ko'radi (`SuperAdminDashboard`). | 01-roles §1 | P2 | [x] |
| R-ROLE-06 | `super_admin` kompaniyalarni yaratadi/faollashtiradi. | 01-roles §1 | P2 | [x] |
| R-ROLE-07 | `super_admin` barcha kompaniyalar bo'yicha audit jurnalini ko'radi. | 01-roles §1 | P10 | [x] |
| R-ROLE-08 | Namuna yaratish: `kontrolyor` — RUXSAT. | 01-roles §1 | P4 | [x] |
| R-ROLE-09 | Namuna yaratish: `chemist` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-10 | Namuna yaratish: `lab_head` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-11 | Namuna yaratish: `director` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-12 | Namuna yaratish: `admin` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-13 | Namuna ko'rish: `kontrolyor` — faqat o'zi yaratganlar. | 01-roles §1 | P4 | [x] |
| R-ROLE-14 | Namuna ko'rish: `chemist` — faqat o'ziga biriktirilganlar. | 01-roles §1 | P4 | [x] |
| R-ROLE-15 | Namuna ko'rish: `lab_head` — kompaniyaning hammasi. | 01-roles §1 | P4 | [x] |
| R-ROLE-16 | Namuna ko'rish: `director` — kompaniyaning hammasi. | 01-roles §1 | P4 | [x] |
| R-ROLE-17 | Namuna ko'rish: `admin` — kompaniyaning hammasi. | 01-roles §1 | P4 | [x] |
| R-ROLE-18 | Kimyogarga biriktirish: `kontrolyor` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-19 | Kimyogarga biriktirish: `chemist` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-20 | Kimyogarga biriktirish: `lab_head` — RUXSAT. | 01-roles §1 | P4 | [x] |
| R-ROLE-21 | Kimyogarga biriktirish: `director` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-22 | Kimyogarga biriktirish: `admin` — TAQIQ. | 01-roles §1 | P4 | [x] |
| R-ROLE-23 | Protokol fayl yuklash: `kontrolyor` — TAQIQ (asosiy fayl; protokol pasporti alohida — R-PROTO-31). | 01-roles §1 | P5 | [x] |
| R-ROLE-24 | Protokol fayl yuklash: `chemist` — RUXSAT. | 01-roles §1 | P5 | [x] |
| R-ROLE-25 | Protokol fayl yuklash: `lab_head` — RUXSAT. | 01-roles §1 | P5 | [x] |
| R-ROLE-26 | Protokol fayl yuklash: `director` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-27 | Protokol fayl yuklash: `admin` — RUXSAT. | 01-roles §1 | P5 | [x] |
| R-ROLE-28 | Protokol tasdiqlash: `kontrolyor` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-29 | Protokol tasdiqlash: `chemist` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-30 | Protokol tasdiqlash: `lab_head` — RUXSAT. | 01-roles §1 | P5 | [x] |
| R-ROLE-31 | Protokol tasdiqlash: `director` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-32 | Protokol tasdiqlash: `admin` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-33 | Protokol yakunlash: `kontrolyor` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-34 | Protokol yakunlash: `chemist` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-35 | Protokol yakunlash: `lab_head` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-36 | Protokol yakunlash: `director` — RUXSAT. | 01-roles §1 | P5 | [x] |
| R-ROLE-37 | Protokol yakunlash: `admin` — TAQIQ. | 01-roles §1 | P5 | [x] |
| R-ROLE-38 | Reyestrni ko'rish: `kontrolyor` — RUXSAT, kompaniyaning barcha `approved` namunalari (tafsilotlari bilan). | 01-roles §1, DECISIONS.md D-31 | P4 | [x] |
| R-ROLE-39 | Reyestrni ko'rish: `chemist` — RUXSAT, kompaniyaning barcha `approved` namunalari (tafsilotlari bilan). | 01-roles §1, DECISIONS.md D-31 | P4 | [x] |
| R-ROLE-40 | Reyestrni ko'rish: `lab_head` — RUXSAT. | 01-roles §1 | P4 | [x] |
| R-ROLE-41 | Reyestrni ko'rish: `director` — RUXSAT. | 01-roles §1 | P4 | [x] |
| R-ROLE-42 | Reyestrni ko'rish: `admin` — RUXSAT. | 01-roles §1 | P4 | [x] |
| R-ROLE-43 | Moddalar: `kontrolyor` — faqat ko'rish (yaratish/tahrirlash TAQIQ). | 01-roles §1 | P3 | [x] |
| R-ROLE-44 | Moddalar: `chemist` — faqat ko'rish (yaratish/tahrirlash TAQIQ). | 01-roles §1 | P3 | [x] |
| R-ROLE-45 | Moddalar: `lab_head` — ko'rish + yaratish + tahrirlash; o'chirish — TAQIQ. | 01-roles §1, 05 §5, DECISIONS.md D-30 | P3 | [x] |
| R-ROLE-46 | Moddalar: `director` — faqat ko'rish (yaratish/tahrirlash TAQIQ). | 01-roles §1 | P3 | [x] |
| R-ROLE-47 | Moddalar: `admin` — to'liq. | 01-roles §1 | P3 | [x] |
| R-ROLE-48 | Reaktivlar: `kontrolyor` — ko'rish va yangi reaktiv kiritish (`reagents:create`); tahrirlash/sarf/tasdiqlash — TAQIQ. | 01-roles §1, DECISIONS.md D-178 | P7 | [x] |
| R-ROLE-49 | Reaktivlar: `chemist` — faqat ko'rish. | 01-roles §1 | P7 | [x] |
| R-ROLE-50 | Reaktivlar: `lab_head` — to'liq. | 01-roles §1 | P7 | [x] |
| R-ROLE-51 | Reaktivlar: `director` — faqat ko'rish. | 01-roles §1 | P7 | [x] |
| R-ROLE-52 | Reaktivlar: `admin` — to'liq. | 01-roles §1 | P7 | [x] |
| R-ROLE-53 | Harorat: `kontrolyor` — faqat ko'rish. | 01-roles §1 | P8 | [x] |
| R-ROLE-54 | Harorat: `chemist` — faqat ko'rish. | 01-roles §1 | P8 | [x] |
| R-ROLE-55 | Harorat: `lab_head` — to'liq. | 01-roles §1 | P8 | [x] |
| R-ROLE-56 | Harorat: `director` — faqat ko'rish. | 01-roles §1 | P8 | [x] |
| R-ROLE-57 | Harorat: `admin` — to'liq. | 01-roles §1 | P8 | [x] |
| R-ROLE-58 | Stabilizatsiya boshlash: `kontrolyor` — TAQIQ. | 01-roles §1 | P9 | [x] |
| R-ROLE-59 | Stabilizatsiya boshlash: `chemist` — TAQIQ. | 01-roles §1 | P9 | [x] |
| R-ROLE-60 | Stabilizatsiya boshlash: `lab_head` — RUXSAT. | 01-roles §1 | P9 | [x] |
| R-ROLE-61 | Stabilizatsiya boshlash: `director` — RUXSAT. | 01-roles §1 | P9 | [x] |
| R-ROLE-62 | Stabilizatsiya boshlash: `admin` — RUXSAT. | 01-roles §1 | P9 | [x] |
| R-ROLE-63 | Stabilizatsiya natija kiritish: `kontrolyor` — TAQIQ. | 01-roles §1 | P9 | [x] |
| R-ROLE-64 | Stabilizatsiya natija kiritish: `chemist` — faqat checkpointga biriktirilgan (`assigned_to`) bo'lsa RUXSAT. | 01-roles §1, DECISIONS.md D-53 | P9 | [x] |
| R-ROLE-65 | Stabilizatsiya natija kiritish: `lab_head` — RUXSAT. | 01-roles §1 | P9 | [x] |
| R-ROLE-66 | Stabilizatsiya natija kiritish: `director` — RUXSAT. | 01-roles §1 | P9 | [x] |
| R-ROLE-67 | Stabilizatsiya natija kiritish: `admin` — RUXSAT. | 01-roles §1 | P9 | [x] |
| R-ROLE-68 | Foydalanuvchilar boshqaruvi: `kontrolyor` — TAQIQ. | 01-roles §1 | P2 | [x] |
| R-ROLE-69 | Foydalanuvchilar boshqaruvi: `chemist` — TAQIQ. | 01-roles §1 | P2 | [x] |
| R-ROLE-70 | Foydalanuvchilar boshqaruvi: `lab_head` — RUXSAT, faqat `kontrolyor`/`chemist` rollaridagi foydalanuvchilar uchun. | 01-roles §1, DECISIONS.md D-16 | P2 | [x] |
| R-ROLE-71 | Foydalanuvchilar boshqaruvi: `director` — faqat ko'rish (yaratish/tahrirlash/parol tiklash TAQIQ). | 01-roles §1 | P2 | [x] |
| R-ROLE-72 | Foydalanuvchilar boshqaruvi: `admin` — to'liq. | 01-roles §1 | P2 | [x] |
| R-ROLE-73 | Faoliyat jurnali: `kontrolyor` — TAQIQ. | 01-roles §1 | P10 | [x] |
| R-ROLE-74 | Faoliyat jurnali: `chemist` — TAQIQ. | 01-roles §1 | P10 | [x] |
| R-ROLE-75 | Faoliyat jurnali: `lab_head` — RUXSAT. | 01-roles §1 | P10 | [x] |
| R-ROLE-76 | Faoliyat jurnali: `director` — RUXSAT. | 01-roles §1 | P10 | [x] |
| R-ROLE-77 | Faoliyat jurnali: `admin` — RUXSAT. | 01-roles §1 | P10 | [x] |
| R-ROLE-78 | Rol ruxsatlaridan tashqari `user_permissions` orqali individual ruxsat berish mumkin, `requirePermission(resource, action)` bilan tekshiriladi. | 01-roles §1 | P2 | [x] |
| R-ROLE-79 | Matritsadagi har bir TAQIQ backend'da (403) majburlanadi — faqat UI'da yashirish yetarli emas. | 01-roles §1, 16 §16 | P12 | [x] |

## TENANT — Ko'p-kompaniyalilik

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-TENANT-01 | `companies` jadvali mavjud (nomi + `slug`, faollik holati). | 02-multitenancy §2, 16 §16 | P2 | [x] |
| R-TENANT-02 | Har bir `users` yozuvi `company_id` ga ega (super_admin uchun `null`). | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-03 | Har bir asosiy jadval (`samples`, `substances`, `protocols`, `reagents`, ...) kompaniya bo'yicha ajratilgan (`company_id`). | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-04 | JWT access tokenida `company_id` bor. | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-05 | `requireCompany` middleware kompaniya kontekstisiz so'rovlarni bloklaydi. | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-06 | Kompaniyalar sahifasi `/companies` faqat `super_admin` uchun. | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-07 | `super_admin` yangi kompaniya yaratadi (nomi + `slug`). | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-08 | `super_admin` kompaniyani faollashtiradi/nofaollashtiradi (`is_active`); jismoniy o'chirish yo'q. | 02-multitenancy §2, DECISIONS.md D-34 | P2 | [x] |
| R-TENANT-09 | `super_admin` kompaniyani tahrirlaydi. | 02-multitenancy §2 | P2 | [x] |
| R-TENANT-10 | Kompaniya boshqa kompaniyalarning ma'lumotini ko'rmaydi (o'z foydalanuvchilari, namunalari, reaktiv va moddalari). | 02-multitenancy §2 | P12 | [x] |
| R-TENANT-11 | HAR BIR tenant jadvaliga so'rov service'da `company_id` bo'yicha filtrlanadi (ilova darajasida). | DECISIONS.md D-12 | P12 | [x] |
| R-TENANT-12 | Har fazada yangi tenant endpointlar uchun kompaniyalararo izolyatsiya integration testi yoziladi. | DECISIONS.md D-12 | P2 | [x] |
| R-TENANT-13 | Barcha tenant endpointlarini qamrab oluvchi yakuniy izolyatsiya integration testi. | DECISIONS.md D-12 | P12 | [x] |
| R-TENANT-14 | `super_admin` CLI skript bilan yaratiladi (`npm run` buyrug'i). | DECISIONS.md D-35 | P2 | [x] |
| R-TENANT-15 | Kompaniya yaratishda `super_admin` shu kompaniyaning birinchi `admin` foydalanuvchisini yaratadi; boshqa foydalanuvchilarni yarata olmaydi. | DECISIONS.md D-35 | P2 | [x] |
| R-TENANT-16 | Nofaollashtirilgan kompaniyani qayta faollashtirish mumkin. | DECISIONS.md D-34 | P2 | [x] |

## SAMPLE — Namunalar

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-SAMPLE-01 | Namuna turi `raw_material` (Xom ashyo) qo'llab-quvvatlanadi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-02 | Namuna turi `finished_product` (Tayyor mahsulot) qo'llab-quvvatlanadi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-03 | Namuna turi `reagent` qo'llab-quvvatlanadi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-04 | Namuna turi `standard_substance` (Standart namuna) qo'llab-quvvatlanadi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-05 | Namuna turi `other` (Boshqa) qo'llab-quvvatlanadi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-06 | Ro'yxatdan tashqari namuna turi rad etiladi (validatsiya); `sample_type` da faqat §3 dagi 5 tur (`in_process` yo'q). | 03-samples §3, DECISIONS.md D-72 | P4 | [x] |
| R-SAMPLE-07 | Namuna statusi `pending_assignment` mavjud. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-08 | Namuna statusi `in_progress` mavjud. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-09 | Namuna statusi `stopped` mavjud. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-10 | Namuna statusi `submitted` mavjud. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-11 | Namuna statusi `approved` mavjud. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-12 | Namuna statusi `rejected` mavjud va ishlatiladi (lab_head rad etganda). | 03-samples §3, DECISIONS.md D-14 | P4 | [x] |
| R-SAMPLE-13 | Kontrolyor yangi namuna yaratadi: modda tanlaydi, lot, seriya raqam, miqdor kiritadi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-14 | Yangi namuna `pending_assignment` holatida yaratiladi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-15 | O'tish `pending_assignment → in_progress`: faqat lab_head, kimyogarga biriktirish orqali. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-16 | Biriktirishda protokol avtomatik `draft` holatida yaratiladi: `finished_product` uchun `final`, boshqa turlar uchun `standard`. | 03-samples §3, DECISIONS.md D-15 | P5 | [x] |
| R-SAMPLE-17 | Biriktirishda kimyogarga `sample_assigned` xabarnomasi yuboriladi (ekran + real vaqt + Telegram, ulangan bo'lsa). | 03-samples §3, 09 §9 | P6 | [~] |
| R-SAMPLE-18 | Faqat `chemist` rolidagi o'sha kompaniya foydalanuvchisiga biriktirish mumkin. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-19 | O'tish `in_progress → stopped`: kimyogar "Tahlilni to'xtatish" bilan. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-20 | To'xtatishda sabab majburiy. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-21 | To'xtatish sababi kamida 5 belgi (4 belgi rad etiladi). | 03-samples §3 | P4 | [x] |
| R-SAMPLE-22 | O'tish `stopped → in_progress`: kimyogar "Davom ettirish" bilan. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-23 | O'tish `in_progress → submitted`: kimyogar protokolni yuborganda (`stopped` dan — taqiq). | 03-samples §3, DECISIONS.md D-36 | P5 | [x] |
| R-SAMPLE-24 | O'tish `submitted → approved`: lab_head "Tasdiqlash" bilan (protokol tasdiqlanishi orqali). | 03-samples §3 | P5 | [x] |
| R-SAMPLE-25 | Lab_head "Rad etish" bosganda namuna `rejected` holatida qoladi; sabab saqlanadi va `sample_tracking` ga yoziladi. | 03-samples §3, DECISIONS.md D-14 | P5 | [x] |
| R-SAMPLE-26 | Diagrammada bo'lmagan o'tishlar rad etiladi (masalan `pending_assignment → submitted`, `approved → in_progress`). | 03-samples §3 | P4 | [x] |
| R-SAMPLE-27 | Kimyogar faqat o'ziga biriktirilgan namunani to'xtata/davom ettira oladi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-28 | Kimyogar o'ziga biriktirilgan namunalarni ko'radi. | 03-samples §3 | P4 | [x] |
| R-SAMPLE-29 | Kimyogar protokolga tahlil faylini (PDF/Word/JPEG/PNG) namuna sahifasida yuklaydi. | 03-samples §3 | P5 | [x] |
| R-SAMPLE-30 | Lab_head `submitted` protokollarni ko'rib chiqadi; tasdiqlansa namuna `approved`, protokolga imzo qo'yiladi. | 03-samples §3 | P5 | [x] |
| R-SAMPLE-31 | `sample_tracking` jadvalida namuna voqealari tarixi yoziladi (kim, qachon, nima qildi). | 16-architecture §16, 00 §0 | P4 | [x] |
| R-SAMPLE-32 | Protokolni to'ldirish/yuklash namunaning o'z sahifasida `ProtocolSection` komponentida bajariladi. | 03-samples §3 | P5 | [x] |
| R-SAMPLE-33 | O'tish `rejected → submitted`: kimyogar faylni yangilab protokolni qayta yuborganda. | DECISIONS.md D-14 | P5 | [x] |
| R-SAMPLE-34 | `stopped` namunadan protokolni yuborish rad etiladi (avval davom ettirish kerak). | DECISIONS.md D-36 | P5 | [x] |
| R-SAMPLE-35 | `lab_head` namunani `in_progress`, `stopped`, `rejected` holatlarida boshqa kimyogarga qayta biriktira oladi; boshqa holatlarda — rad etiladi. | DECISIONS.md D-37 | P4 | [x] |
| R-SAMPLE-36 | Qayta biriktirishda protokol(lar) saqlanib yangi kimyogarga o'tadi; yangi kimyogarga `sample_assigned`, tracking'ga yoziladi. | DECISIONS.md D-37 | P4 | [x] |
| R-SAMPLE-37 | To'xtatish/davom ettirishni faqat biriktirilgan kimyogar qiladi (`lab_head` ham — taqiq). | DECISIONS.md D-38 | P4 | [x] |
| R-SAMPLE-38 | Davom ettirishda sabab ixtiyoriy. | DECISIONS.md D-38 | P4 | [x] |
| R-SAMPLE-39 | `stopped` namunada protokol fayli yuklanmaydi. | DECISIONS.md D-38 | P5 | [x] |
| R-SAMPLE-40 | Namuna maydonlari — D-68 ro'yxati (sxemadagi `samples` ustunlari); avtomatik namuna kodi yo'q. | DECISIONS.md D-68 | P4 | [x] |
| R-SAMPLE-41 | `samples` da `expires_at` va `deadline` ustunlari yo'q. | DECISIONS.md D-17, DECISIONS.md D-71 | P4 | [x] |

## PASS — Namuna pasporti

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-PASS-01 | Namuna pasportini `raw_material`, `finished_product`, `reagent`, `standard_substance` turlariga biriktirish mumkin. | 03-samples §3 | P5 | [x] |
| R-PASS-02 | `other` turidagi namunaga namuna pasporti biriktirilmaydi (Q-20). | 03-samples §3 | P5 | [x] |
| R-PASS-03 | Namuna pasporti (`samples.passport_*`) protokol pasportidan (`protocols.passport_*`) alohida ma'lumot va oqim. | 03-samples §3, 18 §18 | P5 | [~] |
| R-PASS-04 | `reagent`/`standard_substance` uchun pasport — tasdiqlashning yagona yo'li; kimyogar/protokol jarayoni talab qilinmaydi. | 03-samples §3 | P5 | [x] |
| R-PASS-05 | `reagent`/`standard_substance`: lab_head yuklasa pasport avtomatik `approved`. | 03-samples §3 | P5 | [x] |
| R-PASS-06 | `reagent`/`standard_substance`: admin yuklasa pasport avtomatik `approved`. | 03-samples §3 | P5 | [x] |
| R-PASS-07 | Pasport avtomatik `approved` bo'lganda namuna ham darhol `approved` bo'ladi. | 03-samples §3 | P5 | [x] |
| R-PASS-08 | Pasport orqali tasdiqlanganda namunaning ochiq protokollari `approved` ga o'tkaziladi — imzo va xabarnomasiz, tracking'ga "pasport orqali yopildi". | 03-samples §3, DECISIONS.md D-42 | P5 | [x] |
| R-PASS-09 | `reagent`/`standard_substance`: kontrolyor (yoki boshqa oddiy foydalanuvchi) yuklasa pasport `pending` holatda qoladi. | 03-samples §3 | P5 | [x] |
| R-PASS-10 | `pending` pasportni lab_head yoki admin `reviewPassport` bilan tasdiqlaydi. | 03-samples §3 | P5 | [x] |
| R-PASS-11 | `pending` pasportni lab_head yoki admin rad etadi: pasport `rejected`, sabab majburiy (≥5 belgi) va `sample_tracking` voqeasida saqlanadi, namuna `pending_assignment` da qoladi. | 03-samples §3, DECISIONS.md D-39, DECISIONS.md D-85 | P5 | [x] |
| R-PASS-12 | NOTO'G'RI HOLAT: foydalanuvchi o'zi yuklagan pasportni o'zi tasdiqlay olmaydi. | 03-samples §3 | P5 | [x] |
| R-PASS-13 | `pending` pasportni lab_head/admin bo'lmagan foydalanuvchi ko'rib chiqa olmaydi (403). | 03-samples §3 | P5 | [x] |
| R-PASS-14 | `raw_material`/`finished_product` uchun pasport faqat qo'shimcha hujjat — namuna statusini o'zgartirmaydi, oddiy oqimni bypass qilmaydi. | 03-samples §3 | P5 | [x] |
| R-PASS-15 | `raw_material`/`finished_product` pasportini kimyogar faqat o'ziga biriktirilgan namunaga yuklay oladi. | 03-samples §3 | P5 | [x] |
| R-PASS-16 | `raw_material`/`finished_product` pasportini kontrolyor, lab_head, admin yuklay oladi. | 03-samples §3 | P5 | [x] |
| R-PASS-17 | `raw_material`/`finished_product` pasportini boshqa rollar (director, biriktirilmagan kimyogar) yuklay olmaydi. | 03-samples §3 | P5 | [x] |
| R-PASS-18 | Pasport fayli Cloudflare R2'da saqlanadi. | 03-samples §3 | P5 | [x] |
| R-PASS-19 | Pasportni egasi faqat hali tasdiqlanmagan bo'lsa o'chira oladi. | 03-samples §3 | P5 | [x] |
| R-PASS-20 | Pasportni lab_head/admin (tasdiqlangan bo'lsa ham) o'chira oladi. | 03-samples §3 | P5 | [x] |
| R-PASS-21 | Tasdiqlangan pasportni egasi (lab_head/admin bo'lmasa) o'chira olmaydi. | 03-samples §3 | P5 | [x] |
| R-PASS-22 | Rad etilgan pasportni yuklagan foydalanuvchi qayta yuklay oladi. | DECISIONS.md D-39 | P5 | [x] |
| R-PASS-23 | `reagent`/`standard_substance` namunasiga kimyogar biriktirilmaydi (urinish rad etiladi). | DECISIONS.md D-39 | P4 | [x] |
| R-PASS-24 | `reagent`/`standard_substance` pasportini `chemist` yuklay oladi (`pending`), `director` yuklay olmaydi. | DECISIONS.md D-40 | P5 | [~] |
| R-PASS-25 | `raw_material`/`finished_product` pasporti holatsiz qo'shimcha hujjat — `reviewPassport` ularga qo'llanmaydi. | DECISIONS.md D-41 | P5 | [x] |

## REG — Reyestr

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-REG-01 | `/registry` — barcha `approved` namunalarning qidiriladigan arxivi (boshqa statuslar ko'rinmaydi). | 03-samples §3, DECISIONS.md D-07 | P4 | [x] |
| R-REG-02 | Reyestr filtri: namuna turi. | 03-samples §3 | P4 | [x] |
| R-REG-03 | Reyestr filtri: modda nomi. | 03-samples §3 | P4 | [x] |
| R-REG-04 | Reyestr filtri: seriya raqami. | 03-samples §3 | P4 | [x] |
| R-REG-05 | Reyestr filtri: lot raqami. | 03-samples §3 | P4 | [x] |
| R-REG-06 | Reyestr filtri: tasdiqlangan sana oralig'i, DD.MM.YYYY formatida. | 03-samples §3 | P4 | [x] |
| R-REG-07 | Reyestr qatoridan namuna tafsilotlariga o'tish: `/registry/:id`. | 03-samples §3 | P4 | [x] |
| R-REG-08 | Reyestr qatoridan faylni yuklab olish: `finished_product` — `final` protokol fayli; pasport orqali tasdiqlangan — namuna pasporti fayli. | 03-samples §3, DECISIONS.md D-44 | P5 | [x] |
| R-REG-09 | `lab_head` va `admin` namunani reyestrdan o'chiradi — soft-delete (`deleted_at`): barcha ro'yxatlardan yashiriladi, protokol/fayllar/stabilizatsiya saqlanadi, audit'ga yoziladi. | 03-samples §3, DECISIONS.md D-43 | P4 | [x] |
| R-REG-10 | `lab_head` va `admin` dan boshqa rol reyestrdan o'chira olmaydi. | 03-samples §3, DECISIONS.md D-43 | P4 | [x] |
| R-REG-11 | `/protocols` yo'li avtomatik `/registry` ga yo'naltiriladi. | 03-samples §3 | P4 | [x] |
| R-REG-12 | `/protocols/:id` yo'li avtomatik `/registry` ga yo'naltiriladi. | 03-samples §3 | P4 | [x] |
| R-REG-13 | Alohida "Protokollar ro'yxati" sahifasi yo'q. | 03-samples §3, 18 §18 | P4 | [x] |
| R-REG-14 | Direktor finalizatsiyasi namunani reyestrdan chiqarmaydi va namuna statusini o'zgartirmaydi. | DECISIONS.md D-07 | P5 | [x] |
| R-REG-15 | Faol stabilizatsiyasi bor namunani reyestrdan o'chirish rad etiladi. | DECISIONS.md D-43 | P9 | [x] |
| R-REG-16 | `/registry` da "yakunlanmagan" (`approved`, `finalized` emas) filtri. | DECISIONS.md D-50 | P5 | [x] |
| R-REG-17 | `/registry/:id` da direktor uchun protokolni "Yakunlash" tugmasi; alohida sahifa yo'q. | DECISIONS.md D-50 | P5 | [x] |

## PROTO — Protokollar

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-PROTO-01 | Protokol qo'lda qiymat kiritish o'rniga fayl yuklash asosida ishlaydi. | 04-protocols §4, 18 §18 | P5 | [x] |
| R-PROTO-02 | Protokol statusi `draft` mavjud. | 04-protocols §4 | P5 | [x] |
| R-PROTO-03 | Protokol statusi `submitted` mavjud. | 04-protocols §4 | P5 | [x] |
| R-PROTO-04 | Protokol statusi `approved` mavjud. | 04-protocols §4 | P5 | [x] |
| R-PROTO-05 | Protokol statusi `finalized` mavjud. | 04-protocols §4 | P5 | [x] |
| R-PROTO-06 | Protokol statusi `rejected` mavjud. | 04-protocols §4 | P5 | [x] |
| R-PROTO-07 | O'tish `draft → submitted`: faqat biriktirilgan kimyogar fayl yuklab yuboradi. | 04-protocols §4, DECISIONS.md D-45 | P5 | [x] |
| R-PROTO-08 | Asosiy fayl yuklanmagan protokolni yuborish rad etiladi. | 04-protocols §4 | P5 | [x] |
| R-PROTO-09 | O'tish `submitted → approved`: faqat lab_head. | 04-protocols §4 | P5 | [x] |
| R-PROTO-10 | O'tish `submitted → rejected`: faqat lab_head, sabab bilan. | 04-protocols §4 | P5 | [x] |
| R-PROTO-11 | Rad etishda sabab majburiy (bo'sh sabab rad etiladi). | 04-protocols §4 | P5 | [x] |
| R-PROTO-12 | O'tish `approved → finalized`: faqat director. | 04-protocols §4 | P5 | [x] |
| R-PROTO-13 | `finalized` faqat protokol statusiga ta'sir qiladi, namuna statusiga emas. | DECISIONS.md D-07 | P5 | [x] |
| R-PROTO-14 | Rad etilgan protokol `rejected` holatida qoladi (draft'ga qaytmaydi), rad etish sababi saqlanadi. | DECISIONS.md D-14 | P5 | [x] |
| R-PROTO-15 | O'tish `rejected → submitted`: kimyogar faylni yangilab protokolni qayta yuboradi. | DECISIONS.md D-14 | P5 | [x] |
| R-PROTO-16 | Diagrammada bo'lmagan protokol o'tishlari rad etiladi (masalan `draft → approved`, `submitted → finalized`). | 04-protocols §4 | P5 | [x] |
| R-PROTO-17 | Protokol tasdiqlanganda namuna `approved` bo'ladi. | 03-samples §3, 17 §17 | P5 | [x] |
| R-PROTO-18 | `protocol_role` qiymati `standard` — oddiy namunalar uchun yagona protokol (standart). | 04-protocols §4 | P5 | [x] |
| R-PROTO-19 | `protocol_role` qiymati `final` — tayyor mahsulotning yakuniy tahlili. | 04-protocols §4 | P5 | [x] |
| R-PROTO-20 | `protocol_role` qiymati `in_process` — ishlab chiqarish jarayonidagi oraliq tahlil. | 04-protocols §4 | P5 | [x] |
| R-PROTO-21 | Bir namunada har `protocol_role` bo'yicha ko'pi bilan bitta protokol; faqat `finished_product` ikkita (`final` + `in_process`) protokolga ega bo'la oladi. | 04-protocols §4, DECISIONS.md D-15 | P5 | [x] |
| R-PROTO-22 | Asosiy fayl (`file_*`) — tahlil natijasi hisoboti, yuborish uchun majburiy. | 04-protocols §4 | P5 | [x] |
| R-PROTO-23 | Asosiy fayl yangilansa — eskisi almashtiriladi (R2'dan ham). | 04-protocols §4 | P5 | [x] |
| R-PROTO-24 | Ruxsat etilgan formatlar: PDF. | 04-protocols §4, DECISIONS.md D-06 | P5 | [x] |
| R-PROTO-25 | Ruxsat etilgan formatlar: Word `.doc`. | 04-protocols §4, DECISIONS.md D-06 | P5 | [~] |
| R-PROTO-26 | Ruxsat etilgan formatlar: Word `.docx`. | 04-protocols §4, DECISIONS.md D-06 | P5 | [~] |
| R-PROTO-27 | Ruxsat etilgan formatlar: JPEG. | 04-protocols §4, DECISIONS.md D-06 | P5 | [~] |
| R-PROTO-28 | Ruxsat etilgan formatlar: PNG. | 04-protocols §4, DECISIONS.md D-06 | P5 | [~] |
| R-PROTO-29 | Boshqa formatdagi protokol fayllari rad etiladi. | 04-protocols §4 | P5 | [x] |
| R-PROTO-30 | Protokol fayli maksimal 20 MB; undan katta fayl rad etiladi. | 04-protocols §4, DECISIONS.md D-06 | P5 | [x] |
| R-PROTO-31 | Protokol pasporti (`passport_*`) — protokolga qo'shimcha hujjat, chemist/lab_head/admin/kontrolyor yuklay oladi. | 04-protocols §4 | P5 | [x] |
| R-PROTO-32 | Protokol pasportida alohida tasdiqlash oqimi yo'q. | 04-protocols §4, 18 §18 | P5 | [~] |
| R-PROTO-33 | Protokol pasportini `director` yuklay olmaydi. | 04-protocols §4 | P5 | [~] |
| R-PROTO-34 | Qo'shimcha fayllar `protocol_files` faqat `finished_product` protokollariga biriktiriladi (bitta protokolga bir nechta fayl). | 04-protocols §4, DECISIONS.md D-49 | P5 | [~] |
| R-PROTO-35 | Qo'shimcha fayllar ro'yxati ko'rsatiladi. | 04-protocols §4 | P5 | [~] |
| R-PROTO-36 | Qo'shimcha faylni alohida yuklab olish mumkin. | 04-protocols §4 | P5 | [~] |
| R-PROTO-37 | Qo'shimcha faylni alohida o'chirish mumkin. | 04-protocols §4 | P5 | [x] |
| R-PROTO-38 | Endpoint `GET /api/v1/protocols/:id/file` — asosiy faylni yuklab olish. | 04-protocols §4 | P5 | [x] |
| R-PROTO-39 | Endpoint `GET /api/v1/protocols/:id/export` — `.docx` eksport: namuna (tur, modda, lot, seriya), protokol roli va holati, imzolar (kim/rol/vaqt), rad etish sababi (bo'lsa); UI tilida. | 04-protocols §4, DECISIONS.md D-84 | P5 | [~] |
| R-PROTO-40 | DOCX eksport `docx` kutubxonasi bilan `src/utils/docxExport.ts` da generatsiya qilinadi. | 04-protocols §4 | P5 | [~] |
| R-PROTO-41 | Kimyogar protokolga kira oladi, agar `protocol.created_by === kimyogar.id`. | 04-protocols §4 | P5 | [x] |
| R-PROTO-42 | Kimyogar protokolga kira oladi, agar `sample.assigned_to === kimyogar.id`. | 04-protocols §4, 18 §18 | P5 | [x] |
| R-PROTO-43 | Ikkala shart ham bajarilmasa kimyogar protokolga kira olmaydi (403/404). | 04-protocols §4 | P5 | [x] |
| R-PROTO-44 | Imzo: kimyogar yuborishda imzo qo'yadi — `protocol_signatures` yozuvi (foydalanuvchi, rol, harakat, vaqt), parol qayta kiritilmaydi. | 04-protocols §4, DECISIONS.md D-46 | P5 | [x] |
| R-PROTO-45 | Imzo: lab_head tasdiqlashda imzo qo'yadi. | 04-protocols §4 | P5 | [x] |
| R-PROTO-46 | Imzo: director yakunlashda imzo qo'yadi. | 04-protocols §4 | P5 | [x] |
| R-PROTO-47 | Imzolar `protocol_signatures` jadvalida saqlanadi. | 16-architecture §16 | P5 | [x] |
| R-PROTO-48 | Kimyogar yuborganda `protocol_submitted` xabarnomasi yaratiladi. | 09-notifications §9 | P6 | [x] |
| R-PROTO-49 | Tasdiqlanganda `protocol_approved` xabarnomasi yaratiladi. | 09-notifications §9 | P6 | [x] |
| R-PROTO-50 | Rad etilganda `protocol_rejected` xabarnomasi yaratiladi. | 09-notifications §9 | P6 | [x] |
| R-PROTO-51 | `protocol_values` jadvali yangi schemada yo'q. | DECISIONS.md D-09 | P5 | [x] |
| R-PROTO-52 | `finished_product` namunasi biriktirilganda `final` protokol `draft` holatida avtomatik yaratiladi. | DECISIONS.md D-15 | P5 | [x] |
| R-PROTO-53 | `in_process` protokol ixtiyoriy: uni `lab_head` yoki biriktirilgan kimyogar namuna `approved` bo'lguncha yaratadi; boshqa rollar va `approved` dan keyingi urinish rad etiladi. | DECISIONS.md D-15 | P5 | [x] |
| R-PROTO-54 | `finished_product` namunasi statusini faqat `final` protokol belgilaydi (yuborilganda `submitted`, tasdiqlanganda `approved`); `in_process` protokol namuna statusiga ta'sir qilmaydi. | DECISIONS.md D-15 | P5 | [x] |
| R-PROTO-55 | `lab_head`/`admin` protokolga fayl yuklay oladi, lekin yubora olmaydi. | DECISIONS.md D-45 | P5 | [x] |
| R-PROTO-56 | Rad etilganda oldingi imzolar tarix sifatida saqlanadi; qayta yuborishda yangi imzo qo'shiladi. | DECISIONS.md D-46 | P5 | [x] |
| R-PROTO-57 | Asosiy fayl faqat `draft`/`rejected` holatida yuklanadi/almashtiriladi. | DECISIONS.md D-47 | P5 | [x] |
| R-PROTO-58 | `submitted`/`approved`/`finalized` holatida protokolning barcha fayllari (asosiy, pasport, qo'shimcha) qulflangan. | DECISIONS.md D-47 | P5 | [x] |
| R-PROTO-59 | Protokol pasporti va qo'shimcha fayllarni yuklagan foydalanuvchi yoki `lab_head`/`admin` o'chiradi; boshqalar — rad etiladi. | DECISIONS.md D-47 | P5 | [x] |
| R-PROTO-60 | `.docx` eksportni protokolni ko'ra oladigan har kim istalgan statusda yuklab oladi. | DECISIONS.md D-48 | P5 | [~] |
| R-PROTO-61 | `finished_product` bo'lmagan protokolga qo'shimcha fayl (`protocol_files`) biriktirish rad etiladi (legacy istisno yo'q). | DECISIONS.md D-49, DECISIONS.md D-76 | P5 | [~] |
| R-PROTO-62 | `protocols.sample_id` NOT NULL (namunasiz protokol yaratib bo'lmaydi); `substance_id`, `batch_number`, `sample_source`, `notes` ustunlari yo'q. | DECISIONS.md D-74 | P5 | [~] |

## SUBST — Moddalar

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-SUBST-01 | Modda nomi uch tilda: `name_uz`, `name_ru`, `name_en`. | 05-substances §5 | P3 | [x] |
| R-SUBST-02 | `substances` jadvalida yagona `name` ustuni yo'q. | 05-substances §5 | P3 | [x] |
| R-SUBST-03 | Farmakopiya — modda darajasidagi `substances.pharmacopoeia`: EP, BP, UzDSt, USP, OTHER; boshqasi rad etiladi. | 05-substances §5, DECISIONS.md D-67 | P3 | [x] |
| R-SUBST-04 | CAS raqami ixtiyoriy. | 05-substances §5 | P3 | [x] |
| R-SUBST-05 | Modda parametrlari (`substance_parameters`): nomi (bitta `parameter_name` ustuni), o'lchov birligi, min/max chegara, metod (erkin matn). | 05-substances §5, 16 §16, DECISIONS.md D-67 | P3 | [x] |
| R-SUBST-06 | Moddani yaratish/tahrirlash: faqat `lab_head` va `admin`. | 05-substances §5 | P3 | [x] |
| R-SUBST-07 | Moddalarni barcha (kompaniya) rollari ko'radi. | 05-substances §5 | P3 | [x] |
| R-SUBST-08 | Moddalar sahifasi asosiy navigatsiyada (Sidebar) yo'q — namuna yaratishda va modda havolalari orqali ochiladi. | 05-substances §5, 16 §16 | P3 | [x] |
| R-SUBST-09 | Namuna yaratishda modda tanlanadi (kompaniyaning moddalari ro'yxatidan). | 03-samples §3, 05 §5 | P4 | [x] |
| R-SUBST-10 | Moddani faqat `admin` o'chiradi; `lab_head` va boshqalar — 403. | DECISIONS.md D-30 | P3 | [x] |
| R-SUBST-11 | Namuna bog'langan moddani o'chirish 409 bilan rad etiladi. | DECISIONS.md D-30 | P3 | [x] |

## REAG — Reaktivlar va Xarajat jurnali

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-REAG-01 | Reaktiv `quantity` (joriy zaxira) maydoniga ega. | 06-reagents §6 | P7 | [x] |
| R-REAG-02 | Reaktiv `low_stock_threshold` maydoniga ega. | 06-reagents §6 | P7 | [x] |
| R-REAG-03 | Reaktiv `expires_at` (yaroqlilik muddati) maydoniga ega. | 06-reagents §6 | P7 | [x] |
| R-REAG-04 | Reaktiv `is_hazardous` (xavfli modda) belgisiga ega. | 06-reagents §6 | P7 | [x] |
| R-REAG-05 | Tranzaksiya turi `in` loglanadi. | 06-reagents §6 | P7 | [x] |
| R-REAG-06 | Tranzaksiya turi `out` loglanadi. | 06-reagents §6 | P7 | [x] |
| R-REAG-07 | Tranzaksiya turi `adjustment` loglanadi. | 06-reagents §6 | P7 | [x] |
| R-REAG-08 | Tranzaksiya turi `disposal` loglanadi. | 06-reagents §6 | P7 | [x] |
| R-REAG-09 | Har bir zaxira o'zgarishi `reagent_transactions` ga yoziladi (quantity va tranzaksiya bitta tranzaksiyada). | 06-reagents §6 | P7 | [x] |
| R-REAG-10 | Xarajat = `out` turidagi `reagent_transactions`; narx maydoni yo'q. | DECISIONS.md D-08 | P7 | [x] |
| R-REAG-11 | Xarajat jurnali sahifasi `/reagents/journal` — sarfni kalendar ko'rinishida ko'rsatadi. | 06-reagents §6, DECISIONS.md D-08 | P7 | [x] |
| R-REAG-12 | Xarajatlar ro'yxati sahifasi `/expenses` — sarfni ro'yxat ko'rinishida ko'rsatadi. | 06-reagents §6, DECISIONS.md D-08 | P7 | [x] |
| R-REAG-13 | Reaktivga hujjatlar `reagent_documents` orqali biriktiriladi; turi `reagent_doc_type`: `passport`, `analysis`. | 06-reagents §6, DECISIONS.md D-69 | P7 | [x] |
| R-REAG-14 | Reaktiv hujjatlari Cloudflare R2'da saqlanadi. | 12-files §12 | P7 | [x] |
| R-REAG-15 | `is_low_stock` bayrog'i (`quantity < low_stock_threshold`) hisoblanadi va dashboardda ko'rsatiladi. | 06-reagents §6 | P7 | [x] |
| R-REAG-16 | `is_expired` bayrog'i (`expires_at` o'tgan) hisoblanadi va dashboardda ko'rsatiladi. | 06-reagents §6, DECISIONS.md D-17 | P7 | [x] |
| R-REAG-17 | Zaxira kam qolganda `low_stock` xabarnomasi yaratiladi (Q-37). | 09-notifications §9 | P7 | [x] |
| R-REAG-18 | `low_stock` kompaniyaning barcha `lab_head` va `admin` foydalanuvchilariga yuboriladi. | DECISIONS.md D-04 | P7 | [x] |
| R-REAG-19 | Reaktivlar sahifasi asosiy Sidebar'da yo'q. | 16-architecture §16 | P7 | [x] |
| R-REAG-20 | Reaktiv, barcha tranzaksiyalar va hujjatlarni faqat "To'liq" rollar (`lab_head`, `admin`) boshqaradi; "Ko'rish" rollari `out` yozolmaydi (403). | DECISIONS.md D-51 | P7 | [x] |
| R-REAG-21 | Xarajat sahifalari reaktivlarni ko'ra oladigan barcha rollarga faqat o'qish uchun ochiq. | DECISIONS.md D-51 | P7 | [x] |
| R-REAG-22 | Reaktiv maydonlari — D-69 ro'yxati (`name`, `cas_number`, `unit`, `quantity`, `low_stock_threshold`, `expires_at`, `supplier`, `storage_conditions`, `is_hazardous`). | DECISIONS.md D-69 | P7 | [x] |
| R-REAG-23 | Reaktiv hujjati maksimal 20MB va faqat PDF, .doc, .docx, JPEG, PNG; boshqasi rad etiladi. | DECISIONS.md D-79 | P7 | [x] |

## TEMP — Harorat monitoringi

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-TEMP-01 | Har bir sensor uchun min/max chegara `sensor_configs` da saqlanadi. | 07-temperature §7 | P8 | [x] |
| R-TEMP-02 | Harorat ko'rsatkichi `temperature_readings` ga yoziladi. | 07-temperature §7, 16 §16 | P8 | [x] |
| R-TEMP-03 | Namlik ko'rsatkichi ham yoziladi. | 07-temperature §7 | P8 | [x] |
| R-TEMP-04 | Qo'lda kiritilgan o'qish `is_manual = true` bilan belgilanadi. | 07-temperature §7, DECISIONS.md D-03 | P8 | [x] |
| R-TEMP-05 | Chegaradan chiqqan o'qishda `temperature_alerts` yozuvi yaratiladi. | 07-temperature §7 | P8 | [x] |
| R-TEMP-06 | Chegara ichidagi o'qishda alert yaratilmaydi. | 07-temperature §7 | P8 | [x] |
| R-TEMP-07 | Dashboardda "Harorat alertlari" ko'rsatiladi. | 07-temperature §7 | P8 | [~] |
| R-TEMP-08 | Chegaradan chiqqanda `temperature_alert` xabarnomasi yaratiladi. | 09-notifications §9 | P8 | [x] |
| R-TEMP-09 | `temperature_alert` kompaniyaning barcha `lab_head` va `admin` foydalanuvchilariga yuboriladi. | DECISIONS.md D-04 | P8 | [x] |
| R-TEMP-10 | Sensor avtomatik ingest endpointi (`X-Sensor-Key`, sha256 xeshlangan kalit, rate-limit) mavjud (D-03 o'rniga D-167). | DECISIONS.md D-167, D-141 | P8 | [x] |
| R-TEMP-11 | Schema keyinchalik sensor ingest qo'shishga tayyor (o'qishda manba/`is_manual` farqlanadi). | DECISIONS.md D-03 | P8 | [x] |
| R-TEMP-12 | Harorat sahifasi (`temperature/`) asosiy Sidebar'da bor. | 16-architecture §16 | P8 | [x] |
| R-TEMP-13 | Sensor maydonlari: `sensor_id` (identifikator), `location_name` (joyi, xona). | DECISIONS.md D-83 | P8 | [x] |
| R-TEMP-14 | Harorat o'qishini faqat `lab_head`/`admin` kiritadi; "Ko'rish" rollari — 403. | DECISIONS.md D-52 | P8 | [x] |
| R-TEMP-15 | Namlik uchun ixtiyoriy alohida min/max chegara. | DECISIONS.md D-52 | P8 | [x] |
| R-TEMP-16 | Chegaradan chiqqan o'qish uchun alert yaratiladi (15 daqiqalik cooldown, D-138); `lab_head`/`admin` alertni yopadi (D-139). | DECISIONS.md D-52, D-138, D-139 | P8 | [x] |
| R-TEMP-17 | `sensor_id` kompaniya ichida unikal (`UNIQUE(company_id, sensor_id)`): ikki kompaniya bir xil `sensor_id` ishlata oladi, bitta kompaniyada takror rad etiladi. | DECISIONS.md D-78 | P8 | [x] |
| R-TEMP-18 | `temperature_readings` va `temperature_alerts` sensorga `sensor_config_id` (uuid FK) orqali bog'lanadi. | DECISIONS.md D-78 | P8 | [x] |

## STAB — Stabilizatsiya

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-STAB-01 | Stabilizatsiya faqat `status = approved` namunalar uchun boshlanadi. | 08-stability §8 | P9 | [x] |
| R-STAB-02 | `approved` bo'lmagan namunada boshlash rad etiladi. | 08-stability §8 | P9 | [x] |
| R-STAB-03 | Namuna turi cheklanmagan — barcha turlar uchun ruxsat. | 08-stability §8, 18 §18 | P9 | [x] |
| R-STAB-04 | Yangi study `active` holatida yaratiladi (`stability_studies`). | 08-stability §8 | P9 | [x] |
| R-STAB-05 | Checkpointlar qo'lda, ixtiyoriy nom (masalan T9, T18, T24) va sana bilan kiritiladi (`stability_checkpoints`). | 08-stability §8 | P9 | [x] |
| R-STAB-06 | Checkpointlar qattiq T3/T6/T12 bilan cheklanmagan. | 08-stability §8 | P9 | [x] |
| R-STAB-07 | Bir study ichida bir xil nomli ikkita checkpoint bo'lishi mumkin emas (DB unique + validatsiya). | 08-stability §8 | P9 | [x] |
| R-STAB-08 | Turli study'larda bir xil checkpoint nomi ruxsat etiladi. | 08-stability §8 | P9 | [~] |
| R-STAB-09 | Checkpointlarni `lab_head`, `director`, `admin` qo'shadi/o'zgartiradi/o'chiradi. | 08-stability §8, DECISIONS.md D-54 | P9 | [x] |
| R-STAB-10 | Checkpoint statusi `pending` mavjud; yangi checkpoint `pending` da yaratiladi. | 08-stability §8 | P9 | [x] |
| R-STAB-11 | Checkpoint statusi `in_progress` mavjud. | 08-stability §8 | P9 | [x] |
| R-STAB-12 | Checkpoint statusi `overdue` mavjud. | 08-stability §8 | P9 | [x] |
| R-STAB-13 | Checkpoint statusi `completed` mavjud. | 08-stability §8 | P9 | [x] |
| R-STAB-14 | O'tish `pending → in_progress`: birinchi natija kiritilganda avtomatik. | 08-stability §8, DECISIONS.md D-55 | P9 | [x] |
| R-STAB-15 | O'tish `→ overdue`: faqat fon jarayoni muddat o'tganda belgilaydi. | 08-stability §8 | P9 | [x] |
| R-STAB-16 | O'tish `→ completed` (`overdue` checkpoint ham yakunlanishi mumkin). | 08-stability §8 | P9 | [~] |
| R-STAB-17 | `completed` checkpoint `overdue` deb belgilanmaydi. | 08-stability §8 | P9 | [x] |
| R-STAB-18 | Har checkpoint uchun bir nechta natija (`stability_results`): `parameter`, `initial_value` (T0), `current_value`, `specification`, `result_status`. | 08-stability §8 | P9 | [x] |
| R-STAB-19 | `result_status` faqat `pass`/`warning`/`fail`, foydalanuvchi qo'lda tanlaydi. | 08-stability §8, DECISIONS.md D-57 | P9 | [x] |
| R-STAB-20 | 5 ta standart parametr oldindan to'ldiriladi: Tavsif, Assay, Namlik miqdori, Qo'shimcha aralashmalar, Eruvchanlik. | 08-stability §8, DECISIONS.md D-05 | P9 | [x] |
| R-STAB-21 | Qo'shimcha parametr qo'shish mumkin. | 08-stability §8, DECISIONS.md D-05 | P9 | [~] |
| R-STAB-22 | Parametrni (standartlarini ham) olib tashlash mumkin. | 08-stability §8, DECISIONS.md D-05 | P9 | [~] |
| R-STAB-23 | Fon jarayoni `stabilityAlertJob` har 6 soatda ishga tushadi. | 08-stability §8, 16 §16 | P9 | [x] |
| R-STAB-24 | Fon jarayoni muddati o'tgan checkpointlarni `overdue` belgilaydi. | 08-stability §8 | P9 | [x] |
| R-STAB-25 | `overdue` belgilanganda `stability_overdue` xabarnomasi yuboriladi (qabul qiluvchilar — D-13; takrorlanish — Q-46). | 08-stability §8, 09 §9, DECISIONS.md D-13 | P9 | [x] |
| R-STAB-26 | 14 kun ichida muddati yetadigan checkpointlar uchun `stability_due_soon` xabarnomasi yuboriladi. | 08-stability §8 | P9 | [x] |
| R-STAB-27 | 14 kundan uzoq muddatli checkpoint uchun `stability_due_soon` yuborilmaydi. | 08-stability §8 | P9 | [x] |
| R-STAB-28 | `stability_due_soon` bitta checkpoint uchun 24 soatda ko'pi bilan bir marta yuboriladi. | 08-stability §8 | P9 | [x] |
| R-STAB-29 | Stabilizatsiya sahifalari asosiy Sidebar'da yo'q — namuna sahifasi va ichki havolalar orqali ochiladi. | 16-architecture §16 | P9 | [x] |
| R-STAB-30 | Checkpointga ixtiyoriy biriktirilgan kimyogar (`assigned_to`); study'da alohida mas'ul maydoni yo'q. | DECISIONS.md D-53 | P9 | [x] |
| R-STAB-31 | Natijasi bor checkpointni o'chirib bo'lmaydi. | DECISIONS.md D-54 | P9 | [x] |
| R-STAB-32 | Checkpoint `completed` — barcha parametrlar to'ldirilgach "Yakunlash" tugmasi bilan; to'ldirilmagan bo'lsa rad etiladi. | DECISIONS.md D-55 | P9 | [x] |
| R-STAB-33 | `pending` checkpoint ham muddat o'tganda `overdue` bo'ladi. | DECISIONS.md D-55 | P9 | [x] |
| R-STAB-34 | Study statuslari `active` / `completed`; barcha checkpointlar `completed` bo'lganda study avtomatik `completed`; bekor qilish yo'q. | DECISIONS.md D-56, DECISIONS.md D-81 | P9 | [x] |
| R-STAB-35 | `initial_value` (T0) study yaratishda parametr bo'yicha qo'lda kiritiladi va checkpointlarga ko'chadi. | DECISIONS.md D-57 | P9 | [~] |
| R-STAB-36 | Bitta namunada bir vaqtda ko'pi bilan bitta `active` study; ikkinchisi rad etiladi. | DECISIONS.md D-58 | P9 | [x] |
| R-STAB-37 | Study yaratilganda har checkpoint uchun parametr qatorlari (`stability_results`) oldindan yaratiladi: `initial_value` = T0, `current_value` NULL. | DECISIONS.md D-77 | P9 | [~] |

## NOTIF — Xabarnomalar

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-NOTIF-01 | Xabarnoma turi `sample_assigned` — kimyogarga namuna biriktirilganda. | 09-notifications §9 | P6 | [x] |
| R-NOTIF-02 | Xabarnoma turi `sample_approved` — namuna tasdiqlanganda; namunani yaratgan kontrolyor va biriktirilgan kimyogarga. | 09-notifications §9, DECISIONS.md D-13 | P6 | [x] |
| R-NOTIF-03 | Xabarnoma turi `sample_rejected` — lab_head rad etganda; namunani yaratgan kontrolyor va biriktirilgan kimyogarga. | 09-notifications §9, DECISIONS.md D-13, D-14 | P6 | [x] |
| R-NOTIF-04 | Xabarnoma turi `protocol_submitted` — kimyogar protokolni yuborganda; kompaniyaning barcha `lab_head`'lariga. | 09-notifications §9, DECISIONS.md D-13 | P6 | [x] |
| R-NOTIF-05 | Xabarnoma turi `protocol_approved` — protokol tasdiqlanganda; namunaga biriktirilgan kimyogarga (`sample.assigned_to`). | 09-notifications §9, DECISIONS.md D-13 | P6 | [x] |
| R-NOTIF-06 | Xabarnoma turi `protocol_rejected` — protokol rad etilganda; namunaga biriktirilgan kimyogarga (`sample.assigned_to`). | 09-notifications §9, DECISIONS.md D-13 | P6 | [x] |
| R-NOTIF-07 | Xabarnoma turi `temperature_alert` — harorat chegaradan chiqqanda. | 09-notifications §9 | P8 | [x] |
| R-NOTIF-08 | Xabarnoma turi `low_stock` — reaktiv zaxirasi kam qolganda. | 09-notifications §9 | P7 | [x] |
| R-NOTIF-09 | Xabarnoma turi `stability_due_soon` — checkpoint muddati yaqinlashganda. | 09-notifications §9 | P9 | [x] |
| R-NOTIF-10 | Xabarnoma turi `stability_overdue` — checkpoint muddati o'tganda. | 09-notifications §9 | P9 | [x] |
| R-NOTIF-11 | Ilova faqat §9 dagi va P16 qarorlaridagi xabarnoma turlarini yaratadi (`sample_created` — D-171, `reagent_*` — D-169/D-170); legacy `sample_overdue`, `general` faqat ko'chirilgan yozuvlar uchun. | 09-notifications §9, DECISIONS.md D-13, DECISIONS.md D-70, DECISIONS.md D-171 | P6 | [x] |
| R-NOTIF-12 | Kanal 1: xabarnoma `notifications` jadvaliga yoziladi. | 09-notifications §9 | P6 | [x] |
| R-NOTIF-13 | Bazadagi xabarnomalar yuqori o'ng burchakdagi bell ikonasi (`NotificationBell`) orqali ko'rinadi. | 09-notifications §9, 16 §16 | P6 | [x] |
| R-NOTIF-14 | Kanal 2: Socket.IO real vaqtli push. | 09-notifications §9 | P6 | [x] |
| R-NOTIF-15 | Har foydalanuvchi ulanishda o'zining `user:<id>` xonasiga qo'shiladi. | 09-notifications §9 | P6 | [x] |
| R-NOTIF-16 | Yangi xabarnoma `notification:new` hodisasi bilan faqat qabul qiluvchi xonasiga yuboriladi. | 09-notifications §9 | P6 | [x] |
| R-NOTIF-17 | Frontend `notification:new` ni React Query keshiga yozadi (sahifa yangilanmasdan). | 09-notifications §9 | P6 | [x] |
| R-NOTIF-18 | Frontend `notification:new` da toast ko'rsatadi. | 09-notifications §9 | P6 | [x] |
| R-NOTIF-19 | Socket handshake JWT access-token bilan tasdiqlanadi; tokensiz/yaroqsiz ulanish rad etiladi. | 09-notifications §9, 15 §15 | P6 | [x] |
| R-NOTIF-20 | Kanal 3: Telegram push — faqat Telegram akkaunti ulangan foydalanuvchiga. | 09-notifications §9, 13 §13 | P11 | [x] |
| R-NOTIF-21 | Bitta `createNotification()` funksiyasi DB yozuvi, socket push va Telegram push'ni bajaradi. | 13-telegram §13, 16 §16 | P6 | [x] |
| R-NOTIF-22 | `stability_due_soon` / `stability_overdue` checkpointga biriktirilgan kimyogarga (bor bo'lsa) va kompaniyaning `lab_head`'lariga yuboriladi. | DECISIONS.md D-13 | P9 | [x] |
| R-NOTIF-23 | Harakatni bajargan foydalanuvchining o'ziga xabarnoma yuborilmaydi. | DECISIONS.md D-13 | P6 | [x] |
| R-NOTIF-24 | Xabarnoma faqat hodisa sodir bo'lgan kompaniya foydalanuvchilariga yuboriladi. | DECISIONS.md D-13, D-12 | P6 | [x] |
| R-NOTIF-25 | Xabarnomani bittalab o'qilgan deb belgilash. | DECISIONS.md D-59 | P6 | [x] |
| R-NOTIF-26 | "Hammasini o'qilgan deb belgilash". | DECISIONS.md D-59 | P6 | [x] |
| R-NOTIF-27 | Bell ikonasida o'qilmaganlar soni ko'rsatiladi. | DECISIONS.md D-59 | P6 | [x] |
| R-NOTIF-28 | Xabarnomalarni o'chirish va avtomatik tozalash yo'q. | DECISIONS.md D-59 | P6 | [x] |

## USER — Foydalanuvchilar, Admin panel, Ruxsatlar

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-USER-01 | Admin panel `/users` — `lab_head`, `director`, `admin` uchun ochiq. | 10-users §10 | P2 | [x] |
| R-USER-02 | Admin panel `/users` — `kontrolyor` va `chemist` uchun yopiq. | 10-users §10, 01 §1 | P2 | [x] |
| R-USER-03 | Admin panelda foydalanuvchilar ro'yxati (faqat o'z kompaniyasi). | 10-users §10 | P2 | [x] |
| R-USER-04 | Admin panelda foydalanuvchilar statistikasi. | 10-users §10 | P2 | [x] |
| R-USER-05 | Admin panelda yangi foydalanuvchi yaratish: `admin` — istalgan kompaniya roli; `lab_head` — faqat `kontrolyor`/`chemist`. | 10-users §10, DECISIONS.md D-16 | P2 | [x] |
| R-USER-06 | `admin` istalgan foydalanuvchi parolini, `lab_head` faqat `kontrolyor`/`chemist` parolini tiklay oladi. | 10-users §10, 15 §15, DECISIONS.md D-16 | P2 | [x] |
| R-USER-07 | Admin panelda foydalanuvchi loglarini ko'rish (Q-52). | 10-users §10 | P10 | [x] |
| R-USER-08 | `user_permissions` jadvali orqali `resource`+`action` darajasida ruxsat berish. | 10-users §10 | P2 | [x] |
| R-USER-09 | `user_permissions` dan ruxsatni olib tashlash = individual grant'ni o'chirish (rol ruxsatini deny qilib bo'lmaydi). | 10-users §10, DECISIONS.md D-32 | P2 | [x] |
| R-USER-10 | `requirePermission` natijasi so'rov davomida keshlanadi (bitta so'rovda takroriy DB so'rovi yo'q). | 10-users §10 | P2 | [x] |
| R-USER-11 | `resource:action` katalogi P2 da tuziladi va foydalanuvchiga tasdiqlatiladi. | DECISIONS.md D-10 | P2 | [x] |
| R-USER-12 | Har foydalanuvchi `/profile` da o'z parolini o'zgartira oladi. | 10-users §10, 15 §15 | P2 | [x] |
| R-USER-13 | Har foydalanuvchi `/profile` da Telegram akkauntini ulay oladi. | 10-users §10 | P11 | [x] |
| R-USER-14 | Har foydalanuvchi `/profile` da Telegram akkauntini uza oladi. | 10-users §10 | P11 | [x] |
| R-USER-15 | `lab_head` `admin`/`lab_head`/`director` rolidagi foydalanuvchini yarata, tahrirlay va parolini tiklay olmaydi (403). | DECISIONS.md D-16 | P2 | [x] |
| R-USER-16 | `user_permissions` ni faqat `admin` boshqaradi; `lab_head`/`director` urinishi rad etiladi. | DECISIONS.md D-16 | P2 | [x] |
| R-USER-17 | `director` foydalanuvchilarni faqat ko'radi (yaratish/tahrirlash/parol tiklash — 403). | DECISIONS.md D-16, 01 §1 | P2 | [x] |
| R-USER-18 | Effektiv ruxsat = rol ruxsatlari ∪ individual (`user_permissions`) ruxsatlar. | DECISIONS.md D-32 | P2 | [x] |

## AUDIT — Audit va Faoliyat jurnali

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-AUDIT-01 | Audit jurnali sahifasi `/logs` — faqat `super_admin`. | 11-audit §11 | P10 | [x] |
| R-AUDIT-02 | Audit jurnali butun platforma, barcha kompaniyalar bo'yicha tizim hodisalarini ko'rsatadi. | 11-audit §11 | P10 | [x] |
| R-AUDIT-03 | Faoliyat jurnali sahifasi `/activity` — `lab_head`, `director`, `admin`. | 11-audit §11 | P10 | [x] |
| R-AUDIT-04 | Faoliyat jurnali faqat o'z kompaniyasi ichidagi foydalanuvchi harakatlarini ko'rsatadi. | 11-audit §11 | P10 | [x] |
| R-AUDIT-05 | `super_admin` `/activity` ga, kompaniya rollari `/logs` ga kira olmaydi. | 11-audit §11 | P10 | [x] |
| R-AUDIT-06 | Ikkala jurnal backend'da bitta `audit` modulida: `audit.router.ts` (global), `activity.router.ts` (kompaniya bo'yicha). | 11-audit §11 | P10 | [x] |
| R-AUDIT-07 | Audit yozuvlari bitta `audit_log` jadvalida: login/logout/muvaffaqiyatsiz login, CRUD, status o'tishlari, fayl yuklash/o'chirish, ruxsat o'zgarishlari. | 16-architecture §16, DECISIONS.md D-60 | P10 | [x] |
| R-AUDIT-08 | Har bir namuna va protokol uchun aniq tarix — kim, qachon, nima qildi. | 00-overview §0 | P10 | [~] |
| R-AUDIT-09 | Audit va faoliyat jurnallari bitta `audit_log` jadvalidan (faoliyat — kompaniya bo'yicha filtrlangan). | DECISIONS.md D-60 | P10 | [x] |
| R-AUDIT-10 | Jurnal filtrlari: sana, foydalanuvchi, harakat; eksport yo'q; yozuvlar muddatsiz saqlanadi. | DECISIONS.md D-60 | P10 | [~] |
| R-AUDIT-11 | Audit yozuvida sezgir ustunlar (`password_hash`, token/token hash'lari) saqlanmaydi — yozishdan oldin olib tashlanadi. | DECISIONS.md D-62, D-64 | P10 | [x] |
| R-AUDIT-12 | Audit yozuvi ilova (servis) qatlamida yoziladi; audit uchun DB trigger yo'q. | DECISIONS.md D-64 | P10 | [x] |
| R-AUDIT-13 | Audit yozuvi o'zgartirish bilan bitta tranzaksiyada yoziladi — o'zgarish rollback bo'lsa audit yozuvi ham qolmaydi. | DECISIONS.md D-64 | P10 | [x] |
| R-AUDIT-14 | Audit yozuvida `user_id`, `company_id`, `ip_address`, `user_agent` to'ldiriladi. | DECISIONS.md D-64 | P10 | [x] |
| R-AUDIT-15 | `audit_log.record_id` NULL faqat auth hodisalari (login/logout/muvaffaqiyatsiz login) uchun — DB CHECK boshqa hodisada NULL ni rad etadi. | DECISIONS.md D-80 | P2 | [x] |

## FILE — Fayllarni saqlash

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-FILE-01 | Barcha fayllar (protokol hujjatlari, pasportlar, reaktiv hujjatlari) Cloudflare R2'da saqlanadi; lokal disk ishlatilmaydi. | 12-files §12, DECISIONS.md D-06 | P5 | [~] |
| R-FILE-02 | R2 bilan ishlash `@aws-sdk/client-s3` orqali. | 12-files §12 | P5 | [x] |
| R-FILE-03 | Generic `files` moduli: yuklash. | 12-files §12 | P5 | [x] |
| R-FILE-04 | Generic `files` moduli: ro'yxat. | 12-files §12 | P5 | [x] |
| R-FILE-05 | Generic `files` moduli — UI'siz umumiy yuklash/yuklab olish servisi (R2 kaliti + metadata); yuklab olish backend orqali stream yoki 5 daqiqalik imzolangan URL. | 12-files §12, DECISIONS.md D-61 | P5 | [x] |
| R-FILE-06 | Generic `files` moduli: o'chirish. | 12-files §12 | P5 | [x] |
| R-FILE-07 | `multer` xotira-saqlash (memory storage) bilan qabul qilinadi. | 12-files §12 | P5 | [x] |
| R-FILE-08 | Generic `files` moduli limiti 50MB; undan katta fayl rad etiladi. | 12-files §12, DECISIONS.md D-06 | P5 | [x] |
| R-FILE-09 | Generic `files` moduli faqat PDF/.doc/.docx/JPEG/PNG qabul qiladi. | 12-files §12, DECISIONS.md D-06 | P5 | [x] |
| R-FILE-10 | Fayl metama'lumoti `files` jadvalida saqlanadi. | 16-architecture §16 | P5 | [x] |
| R-FILE-11 | R2 `R2_*` muhit o'zgaruvchilari orqali sozlanadi. | 12-files §12 | P5 | [x] |

## TG — Telegram

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-TG-01 | Bot `grammy` kutubxonasida. | 13-telegram §13 | P11 | [x] |
| R-TG-02 | Bot buyrug'i `/start` (shu jumladan `/start <token>` bilan akkaunt ulash). | 13-telegram §13 | P11 | [x] |
| R-TG-03 | Bot buyrug'i `/help` (Q-57). | 13-telegram §13 | P11 | [x] |
| R-TG-04 | Bot buyrug'i `/status` (Q-57). | 13-telegram §13 | P11 | [x] |
| R-TG-05 | Bot buyrug'i `/unlink`. | 13-telegram §13 | P11 | [x] |
| R-TG-06 | Mini App: mavjud React frontend Telegram WebApp sifatida ochiladi (to'liq LIMS). | 13-telegram §13 | P11 | [x] |
| R-TG-07 | Ulash oqimi: veb-login → Profil → "Telegram ulash" → `POST /telegram/link-token`. | 13-telegram §13 | P11 | [x] |
| R-TG-08 | Link-tokenlar `telegram_link_tokens` jadvalida SHA-256 xesh sifatida saqlanadi (xom token bazaga yozilmaydi); token bir martalik. | 16-architecture §16, DECISIONS.md D-65 | P11 | [x] |
| R-TG-09 | Bot `/start <token>` ni qabul qilib akkauntni foydalanuvchiga bog'laydi (`users` dagi Telegram maydonlari). | 13-telegram §13, 16 §16 | P11 | [x] |
| R-TG-10 | WebApp login: `initData` → `POST /telegram/webapp-auth` → avtomatik kirish. | 13-telegram §13 | P11 | [x] |
| R-TG-11 | `webapp-auth` `initData` ni HMAC-SHA256 bilan tekshiradi; noto'g'ri imzo rad etiladi. | 13-telegram §13 | P11 | [x] |
| R-TG-12 | Ulanmagan Telegram akkaunti bilan `webapp-auth` kirish bermaydi. | 13-telegram §13 | P11 | [x] |
| R-TG-13 | `createNotification()` Telegram'ga fire-and-forget yuboradi — Telegram xatosi asosiy amalni buzmaydi. | 13-telegram §13 | P11 | [x] |
| R-TG-14 | Dasturlash muhitida bot polling rejimida avtomatik ishga tushadi. | 13-telegram §13 | P11 | [x] |
| R-TG-15 | Production'da webhook rejimi: `TELEGRAM_WEBHOOK_URL` + `TELEGRAM_WEBHOOK_SECRET`. | 13-telegram §13 | P11 | [x] |
| R-TG-16 | Webhook so'rovlari secret bilan tekshiriladi; noto'g'ri secret rad etiladi. | 13-telegram §13 | P11 | [x] |
| R-TG-17 | `TELEGRAM_BOT_TOKEN` yo'q bo'lsa bot ishga tushmaydi, ilova ishlashda davom etadi. | 13-telegram §13 | P11 | [x] |
| R-TG-18 | Ishlatilgan yoki muddati o'tgan link token bilan `/start <token>` rad etiladi (muddat — Q-55). | DECISIONS.md D-65 | P11 | [x] |

## I18N — Ko'p tillilik

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-I18N-01 | Uch til: o'zbek, rus, ingliz — `i18next` + `react-i18next`. | 14-i18n §14 | P1 | [x] |
| R-I18N-02 | Standart til — o'zbek. | 14-i18n §14 | P1 | [x] |
| R-I18N-03 | Tarjima fayllari `src/i18n/locales/` da: `uz.json`, `ru.json`, `en.json`. | 14-i18n §14, 16 §16 | P1 | [x] |
| R-I18N-04 | Har sahifada `useTranslation()` dan `t('key')` ishlatiladi. | 14-i18n §14 | P1 | [x] |
| R-I18N-05 | JSX ichida qattiq yozilgan matn yo'q (lint/test bilan tekshiriladi). | 14-i18n §14 | P12 | [~] |
| R-I18N-06 | Uchala tilda kalitlar to'liq — bir tilda bor kalit qolgan ikkitasida ham bor (avtomatik test). | 14-i18n §14 | P12 | [x] |
| R-I18N-07 | Tanlangan til `localStorage` da saqlanadi. | 14-i18n §14 | P1 | [x] |
| R-I18N-08 | Til top bar'dagi til almashtirgichi orqali tanlanadi. | 14-i18n §14 | P1 | [x] |
| R-I18N-09 | Modda nomi joriy tilga mos `name_uz`/`name_ru`/`name_en` dan ko'rsatiladi. | 05-substances §5 | P3 | [x] |

## AUTH — Autentifikatsiya va xavfsizlik

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-AUTH-01 | Auth moduli: login. | 16-architecture §16 | P2 | [x] |
| R-AUTH-02 | Auth moduli: logout (sessiyani bekor qiladi). | 16-architecture §16 | P2 | [x] |
| R-AUTH-03 | Auth moduli: refresh (`/auth/refresh`). | 15-auth §15 | P2 | [x] |
| R-AUTH-04 | Auth moduli: me (joriy foydalanuvchi). | 16-architecture §16 | P2 | [x] |
| R-AUTH-05 | Access token — JWT, 30 daqiqa amal qiladi. | 15-auth §15 | P2 | [x] |
| R-AUTH-06 | Access token `Authorization: Bearer ...` sarlavhasida har so'rovda yuboriladi. | 15-auth §15 | P2 | [x] |
| R-AUTH-07 | Refresh token — JWT, 7 kun amal qiladi. | 15-auth §15 | P2 | [x] |
| R-AUTH-08 | Refresh token HTTP-only cookie'da, faqat `/auth/refresh` da ishlatiladi (Q-61). | 15-auth §15 | P2 | [x] |
| R-AUTH-09 | Bazada refresh token xom holda emas, faqat SHA-256 xeshi saqlanadi (`sessions`). | 15-auth §15 | P2 | [x] |
| R-AUTH-10 | Har refresh'da refresh token rotatsiya qilinadi; eski token qayta ishlatilmaydi. | 15-auth §15 | P2 | [x] |
| R-AUTH-11 | Bir foydalanuvchi bir vaqtda ko'pi bilan 3 ta aktiv sessiyaga ega. | 15-auth §15 | P2 | [x] |
| R-AUTH-12 | 4-sessiya ochilganda eng eskisi avtomatik o'chiriladi (Q-58). | 15-auth §15 | P2 | [x] |
| R-AUTH-13 | Harakatsizlik `SESSION_IDLE_TIMEOUT_MINUTES` dan oshsa sessiya avtomatik tugaydi (Q-59). | 15-auth §15 | P2 | [x] |
| R-AUTH-14 | `SESSION_IDLE_TIMEOUT_MINUTES` standart qiymati 30 daqiqa. | 15-auth §15 | P2 | [x] |
| R-AUTH-15 | Access token va Socket.IO handshake bitta `verifyAccessToken` funksiyasi bilan tekshiriladi. | 15-auth §15 | P6 | [x] |
| R-AUTH-16 | Parol bcrypt 10 round bilan xeshlanadi. | 15-auth §15 | P2 | [x] |
| R-AUTH-17 | Foydalanuvchi o'z parolini o'zgartira oladi. | 15-auth §15 | P2 | [x] |
| R-AUTH-18 | Frontend axios 401 interceptor + token refresh navbati (parallel 401'larda bitta refresh). | 16-architecture §16 | P2 | [x] |
| R-AUTH-19 | Frontend auth holati Zustand `store/authStore.ts` da (foydalanuvchi, token). | 16-architecture §16 | P2 | [x] |
| R-AUTH-20 | Nofaol kompaniya foydalanuvchisi login qila olmaydi; nofaollashtirilganda faol sessiyalari darhol bekor qilinadi. | 02-multitenancy §2, DECISIONS.md D-34 | P2 | [x] |
| R-AUTH-21 | Login identifikatori — `users.email`, butun platforma bo'yicha unikal; takroriy email bilan foydalanuvchi yaratish rad etiladi. | DECISIONS.md D-66 | P2 | [x] |
| R-AUTH-22 | Parol siyosati: kamida 8 belgi, kamida bitta harf va bitta raqam; mos kelmasa 400. | DECISIONS.md D-66 | P2 | [x] |
| R-AUTH-23 | Login endpointiga alohida rate-limit: bitta IP'dan 15 daqiqada 10 urinish, keyingisi 429. | DECISIONS.md D-66 | P2 | [x] |
| R-AUTH-24 | Almashtirilgan (eski) refresh token qayta ishlatilsa — 401 `TOKEN_REUSED` va o'sha sessiya bekor qilinadi. | DECISIONS.md D-88 | P2 | [x] |
| R-AUTH-25 | Noma'lum email va noto'g'ri parol uchun bir xil javob (401 `INVALID_CREDENTIALS`); nofaol hisob holati faqat to'g'ri paroldan keyin (403 `ACCOUNT_INACTIVE`). | DECISIONS.md D-91 | P2 | [x] |
| R-AUTH-26 | Email trim + kichik harf bilan saqlanadi va solishtiriladi (DB CHECK `email = lower(email)`). | DECISIONS.md D-91 | P2 | [x] |

## SEC — Xavfsizlik choralari

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-SEC-01 | `helmet` HTTP xavfsizlik sarlavhalarini qo'yadi. | 15-auth §15 | P1 | [x] |
| R-SEC-02 | Global rate-limit: IP boshiga 15 daqiqada 2000 so'rov. | 15-auth §15 | P1 | [x] |
| R-SEC-03 | Rate-limit faqat `NODE_ENV=production` da yoqiladi. | 15-auth §15 | P1 | [x] |
| R-SEC-04 | Barcha kiruvchi ma'lumotlar Zod bilan validatsiya qilinadi. | 15-auth §15 | P1 | [x] |
| R-SEC-05 | Muhit o'zgaruvchilari Zod bilan validatsiya qilinadi; noto'g'ri env'da server ishga tushmaydi. | 15-auth §15, 16 §16 | P1 | [x] |
| R-SEC-06 | SQL faqat parametrlashtirilgan (`$1`), string konkatenatsiya yo'q. | 16-architecture §16 | P12 | [x] |
| R-SEC-07 | Sirlar (token, parol, kalitlar) logga yozilmaydi. | 15-auth §15 | P12 | [x] |

## ARCH — Texnik arxitektura (env, middleware, jadvallar, infratuzilma)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-ARCH-01 | Backend: Express.js + TypeScript + PostgreSQL, raw `pg`, ORM yo'q. | 16-architecture §16 | P1 | [x] |
| R-ARCH-02 | `src/app.ts` — entry point: middleware, router ulash, Socket.IO va botni ishga tushirish. | 16-architecture §16 | P1 | [~] |
| R-ARCH-03 | `config/database.ts` — pg pool, `query()` va `withTransaction()`. | 16-architecture §16 | P1 | [x] |
| R-ARCH-04 | Ko'p-bosqichli yozuvlar `withTransaction()` ichida. | 16-architecture §16 | P1 | [x] |
| R-ARCH-05 | `config/env.ts` — Zod env validatsiyasi (cloud yoki lokal DB, R2, Telegram). | 16-architecture §16 | P1 | [x] |
| R-ARCH-06 | `config/swagger.ts` — API hujjatlari. | 16-architecture §16 | P1 | [~] |
| R-ARCH-07 | Swagger UI faqat `development` muhitida, login formasi bilan (Q-63). | 16-architecture §16 | P1 | [x] |
| R-ARCH-08 | Middleware `authenticate.ts`: JWT tekshiruv. | 16-architecture §16 | P2 | [x] |
| R-ARCH-09 | Middleware `requireRole()`. | 16-architecture §16 | P2 | [x] |
| R-ARCH-10 | Middleware `requireCompany()`. | 16-architecture §16 | P2 | [x] |
| R-ARCH-11 | Middleware `requirePermission()`. | 16-architecture §16 | P2 | [x] |
| R-ARCH-12 | Middleware `sessionTimeout.ts`: harakatsizlikda sessiyani tugatish. | 16-architecture §16 | P2 | [x] |
| R-ARCH-13 | Middleware `errorHandler.ts`: markazlashtirilgan xato handler (domen xatolari → HTTP kod). | 16-architecture §16 | P1 | [x] |
| R-ARCH-14 | Har modul naqshi: `*.router.ts` (Router + Swagger annotatsiya), `*.controller.ts`, `*.service.ts` (SQL + logika + domen xato klassi), `*.schemas.ts` (Zod). | 16-architecture §16 | P1 | [~] |
| R-ARCH-15 | Backend modullari: auth, admin, companies, substances, protocols, samples, reagents, temperature, stability, notifications, dashboard, files, audit, telegram. | 16-architecture §16 | P1 | [~] |
| R-ARCH-16 | `realtime/socket.ts` — Socket.IO server bir xil HTTP server ustida, JWT handshake, `user:<id>` xonalar. | 16-architecture §16 | P6 | [x] |
| R-ARCH-17 | `jobs/stabilityAlertJob.ts` — 6 soatlik fon jarayoni. | 16-architecture §16 | P9 | [~] |
| R-ARCH-18 | `utils/logger.ts` — Winston logger. | 16-architecture §16 | P1 | [x] |
| R-ARCH-19 | Migratsiyalar `db/migrations/` da raqamlangan SQL fayllar, `npm run migrate` bilan qo'llaniladi. | 16-architecture §16 | P1 | [x] |
| R-ARCH-20 | Qo'llangan migratsiyalar `schema_migrations` jadvalida kuzatiladi; qayta qo'llanmaydi. | 16-architecture §16 | P1 | [x] |
| R-ARCH-21 | Toza baseline schema (eski 038 migratsiya ko'chirilmaydi). | DECISIONS.md D-01 | P1 | [~] |
| R-ARCH-22 | Jadval `companies`. | 16-architecture §16 | P2 | [x] |
| R-ARCH-23 | Jadval `users` (`company_id`, Telegram bog'lanish maydonlari bilan). | 16-architecture §16 | P2 | [x] |
| R-ARCH-24 | Jadval `sessions` (refresh token hash). | 16-architecture §16 | P2 | [x] |
| R-ARCH-25 | Jadval `user_permissions`. | 16-architecture §16 | P2 | [x] |
| R-ARCH-26 | Jadval `telegram_link_tokens`. | 16-architecture §16 | P11 | [x] |
| R-ARCH-27 | Jadval `substances`. | 16-architecture §16 | P3 | [x] |
| R-ARCH-28 | Jadval `substance_parameters`. | 16-architecture §16 | P3 | [x] |
| R-ARCH-29 | Jadval `protocols`. | 16-architecture §16 | P5 | [x] |
| R-ARCH-30 | Jadval `protocol_signatures`. | 16-architecture §16 | P5 | [x] |
| R-ARCH-31 | Jadval `protocol_files`. | 04-protocols §4 | P5 | [x] |
| R-ARCH-32 | Jadval `samples`. | 16-architecture §16 | P4 | [x] |
| R-ARCH-33 | Jadval `sample_tracking`. | 16-architecture §16 | P4 | [x] |
| R-ARCH-34 | Jadval `reagents`. | 16-architecture §16 | P7 | [x] |
| R-ARCH-35 | Jadval `reagent_transactions`. | 16-architecture §16 | P7 | [x] |
| R-ARCH-36 | Jadval `reagent_documents`. | 16-architecture §16 | P7 | [x] |
| R-ARCH-37 | Jadval `sensor_configs`. | 16-architecture §16 | P8 | [x] |
| R-ARCH-38 | Jadval `temperature_readings`. | 16-architecture §16 | P8 | [x] |
| R-ARCH-39 | Jadval `temperature_alerts`. | 16-architecture §16 | P8 | [x] |
| R-ARCH-40 | Jadval `stability_studies`. | 16-architecture §16 | P9 | [x] |
| R-ARCH-41 | Jadval `stability_checkpoints`. | 16-architecture §16 | P9 | [x] |
| R-ARCH-42 | Jadval `stability_results`. | 16-architecture §16 | P9 | [x] |
| R-ARCH-43 | Jadval `notifications`. | 16-architecture §16 | P6 | [x] |
| R-ARCH-44 | Jadval `files`. | 16-architecture §16 | P5 | [x] |
| R-ARCH-45 | Jadval `audit_log`. | 16-architecture §16 | P10 | [x] |
| R-ARCH-46 | Jadval `schema_migrations`. | 16-architecture §16 | P1 | [x] |
| R-ARCH-47 | Env `DATABASE_URL` — cloud (Neon/Railway/Supabase) yoki lokal PostgreSQL. | 16-architecture §16 | P1 | [x] |
| R-ARCH-48 | Env `SESSION_IDLE_TIMEOUT_MINUTES` (standart 30). | 15-auth §15 | P2 | [x] |
| R-ARCH-49 | Env `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_ENDPOINT`. | 12-files §12, DECISIONS.md D-18, D-25 | P5 | [x] |
| R-ARCH-50 | Env `TELEGRAM_BOT_TOKEN`. | 13-telegram §13 | P11 | [x] |
| R-ARCH-51 | Env `TELEGRAM_BOT_USERNAME`. | 13-telegram §13 | P11 | [x] |
| R-ARCH-52 | Env `TELEGRAM_WEBHOOK_URL` (production). | 13-telegram §13 | P11 | [x] |
| R-ARCH-53 | Env `TELEGRAM_WEBHOOK_SECRET` (production). | 13-telegram §13 | P11 | [x] |
| R-ARCH-54 | Env `NODE_ENV` (development/production — Swagger, rate-limit, Telegram rejimi unga bog'liq). | 15 §15, 16 §16 | P1 | [x] |
| R-ARCH-55 | Env `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`. | 15-auth §15, DECISIONS.md D-18, D-25 | P2 | [x] |
| R-ARCH-56 | Hosting-agnostik: hammasi `.env` orqali, `npm run build` + `npm start`; Docker yo'q. | DECISIONS.md D-11 | P12 | [ ] |
| R-ARCH-57 | Eski bazadan ma'lumot ko'chirish ETL skripti. | DECISIONS.md D-01, DECISIONS.md D-151 | P12 | [x] |
| R-ARCH-58 | `Dockerfile` ixtiyoriy (faqat P12 da, kerak bo'lsa). | DECISIONS.md D-11 | P12 | [ ] |
| R-ARCH-59 | Node 24 LTS: `.nvmrc`, `engines` va CI workflow Node 24 da. | DECISIONS.md D-20 | P1 | [x] |
| R-ARCH-60 | Backend ESM (`NodeNext`, nisbiy importlarda `.js`); dev `tsx watch`; build `tsc` + SQL migratsiyalarni `dist` ga ko'chirish. | DECISIONS.md D-21 | P1 | [x] |
| R-ARCH-61 | `src/app.ts` faqat `createApp()` ni eksport qiladi; `src/server.ts` serverni ishga tushiradi va SIGINT/SIGTERM da graceful shutdown qiladi. | DECISIONS.md D-21 | P1 | [~] |
| R-ARCH-62 | Muvaffaqiyatli javob `{ data, meta? }`, ro'yxatda `meta: { page, limit, total }`. | DECISIONS.md D-22 | P1 | [x] |
| R-ARCH-63 | Xato javobi `{ error: { code, message, details?, requestId } }`. | DECISIONS.md D-22 | P1 | [x] |
| R-ARCH-64 | API prefiksi `/api/v1`. | DECISIONS.md D-22 | P1 | [x] |
| R-ARCH-65 | Pagination: `page` (default 1), `limit` (default 20, max 100); chegaradan tashqari qiymat 400. | DECISIONS.md D-22 | P1 | [x] |
| R-ARCH-66 | Migratsiyalar faqat oldinga (down yo'q). | DECISIONS.md D-24 | P1 | [x] |
| R-ARCH-67 | Qo'llangan migratsiya fayli checksum'i o'zgarsa runner xato beradi. | DECISIONS.md D-24 | P1 | [x] |
| R-ARCH-68 | Env qoidalari: JWT sirlari ≥32, production'da R2_* va FRONTEND_URL majburiy, Telegram token → username (+ production'da webhook URL/secret). | DECISIONS.md D-25, D-26 | P1 | [x] |
| R-ARCH-69 | ETL eski `audit_logs` ni yangi audit jadvaliga ko'chirmaydi; eski baza dump'i arxiv sifatida saqlanadi. | DECISIONS.md D-63 | P12 | [x] |
| R-ARCH-70 | ETL har ko'chirilgan namuna va protokol uchun bitta "legacy'dan ko'chirildi" tracking voqeasini yozadi: joriy status, asl `created_at`/`updated_at`. | DECISIONS.md D-63 | P12 | [x] |
| R-ARCH-71 | `user_permissions` da `company_id` (NOT NULL, tenant filtri). | DECISIONS.md D-12, DECISIONS.md D-70 | P2 | [x] |
| R-ARCH-72 | `substance_parameters` da `company_id` (NOT NULL, tenant filtri). | DECISIONS.md D-12, DECISIONS.md D-70 | P3 | [x] |
| R-ARCH-73 | `protocol_signatures` va `protocol_files` da `company_id` (NOT NULL, tenant filtri). | DECISIONS.md D-12, DECISIONS.md D-70 | P5 | [x] |
| R-ARCH-74 | `reagent_transactions` va `reagent_documents` da `company_id` (NOT NULL, tenant filtri). | DECISIONS.md D-12, DECISIONS.md D-70 | P7 | [x] |
| R-ARCH-75 | `temperature_readings` va `temperature_alerts` da `company_id` (NOT NULL, tenant filtri). | DECISIONS.md D-12, DECISIONS.md D-70 | P8 | [x] |
| R-ARCH-76 | `stability_checkpoints` va `stability_results` da `company_id` (NOT NULL, tenant filtri). | DECISIONS.md D-12, DECISIONS.md D-70 | P9 | [x] |
| R-ARCH-77 | `users` CHECK: `role = 'super_admin'` ⇔ `company_id IS NULL` (DB darajasida rad etiladi). | DECISIONS.md D-70 | P2 | [x] |
| R-ARCH-78 | `protocol_signatures` da `action` ustuni bor va `UNIQUE(protocol_id, role)` yo'q — qayta yuborishda kimyogarning ikkinchi imzosi saqlanadi. | DECISIONS.md D-46, DECISIONS.md D-70 | P5 | [x] |
| R-ARCH-79 | `protocols.passport_uploaded_by` — protokol pasportini yuklagan foydalanuvchi saqlanadi. | DECISIONS.md D-47, DECISIONS.md D-70 | P5 | [x] |
| R-ARCH-80 | `notification_type` enum'ida §9 dagi 10 tur (shu jumladan `temperature_alert`, `low_stock`) bor; `notifications.type` da DEFAULT yo'q. | DECISIONS.md D-70 | P6 | [x] |
| R-ARCH-81 | `stability_studies`: status CHECK faqat `active`, `completed`; unikallik faqat `status = 'active'` qatorlar bo'yicha (bitta namunada bir nechta yakunlangan study mumkin). | DECISIONS.md D-58, DECISIONS.md D-70, DECISIONS.md D-81 | P9 | [x] |
| R-ARCH-82 | ETL boshida xavfsizlik tekshiruvi: `sample_documents`, `protocol_values`, namunasiz protokollar, `finished_product` bo'lmagan protokollardagi `protocol_files`, `cancelled` study, `in_process` namuna soni 0 bo'lmasa ETL to'xtaydi va xabar beradi. | DECISIONS.md D-82 | P12 | [x] |
| R-ARCH-83 | ETL `samples.expires_at`/`deadline` qiymatini shu namunaning "legacy'dan ko'chirildi" tracking voqeasi izohiga yozadi. | DECISIONS.md D-71 | P12 | [x] |
| R-ARCH-84 | ETL `users.password_hash` eski xeshlarini ko'chirmaydi, foydalanuvchilarga vaqtinchalik parol/sozlash tokeni beradi. | DECISIONS.md D-82, DECISIONS.md D-151 | P12 | [x] |
| R-ARCH-85 | ETL `users.email` ni kichik harfga keltiradi; registr bo'yicha to'qnashuvlar bo'lsa ETL to'xtaydi va hisobot beradi. | DECISIONS.md D-91 | P12 | [x] |

## FE — Frontend sahifalar, yo'llar, Sidebar

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-FE-01 | Frontend: React + TypeScript + Vite + Tailwind CSS. | 16-architecture §16 | P1 | [x] |
| R-FE-02 | `src/api/client.ts` — axios instance (401 interceptor bilan, R-AUTH-18). | 16-architecture §16 | P1 | [x] |
| R-FE-03 | `src/api/` da har modul uchun API funksiyalari (companies, admin, auditLogs, dashboard, notifications, telegram, ...). | 16-architecture §16 | P1 | [~] |
| R-FE-04 | `src/hooks/` da har modul uchun React Query hooklari. | 16-architecture §16 | P1 | [~] |
| R-FE-05 | `hooks/useNotificationSocket.ts` — Socket.IO ulanishi va real vaqtli yangilash. | 16-architecture §16 | P6 | [x] |
| R-FE-06 | `lib/socket.ts` — Socket.IO client ulanish/uzish (logout'da uziladi). | 16-architecture §16 | P6 | [x] |
| R-FE-07 | `types/index.ts` — TypeScript interfeyslari. | 16-architecture §16 | P1 | [~] |
| R-FE-08 | UI komponentlari `src/ui` dizayn tizimida (D-153): DataTable, Modal, Spinner, Pagination va boshqalar; NotificationBell — layout. | 16-architecture §16 | P1 | [x] |
| R-FE-09 | Layout: `AppLayout`, `Sidebar` (rol bo'yicha; super_admin uchun alohida menyu). | 16-architecture §16 | P1 | [x] |
| R-FE-10 | Sidebar elementi: Dashboard (Q-64). | 16-architecture §16 | P1 | [x] |
| R-FE-11 | Sidebar elementi: Namunalar. | 16-architecture §16 | P4 | [x] |
| R-FE-12 | Sidebar elementi: Reyestr. | 16-architecture §16 | P4 | [x] |
| R-FE-13 | Sidebar elementi: Harorat. | 16-architecture §16 | P8 | [x] |
| R-FE-14 | Sidebar elementi: Foydalanuvchilar (faqat lab_head/director/admin). | 16 §16, 10 §10 | P2 | [x] |
| R-FE-15 | Sidebar elementi: Faoliyat (faqat lab_head/director/admin). | 16 §16, 11 §11 | P10 | [x] |
| R-FE-16 | Sidebar'da Moddalar, Reaktivlar, Stabilizatsiya elementlari YO'Q. | 16-architecture §16 | P1 | [x] |
| R-FE-17 | super_admin Sidebar'i faqat Kompaniyalar va Audit jurnali. | 01 §1, 16 §16 | P2 | [x] |
| R-FE-18 | Sahifa: auth (login). | 16-architecture §16 | P2 | [x] |
| R-FE-19 | Sahifa: Dashboard — `ChemistDashboard`. | 16-architecture §16 | P6 | [x] |
| R-FE-20 | Sahifa: Dashboard — `DirectorDashboard`. | 16-architecture §16 | P6 | [x] |
| R-FE-21 | Sahifa: Dashboard — `LabHeadDashboard`. | 16-architecture §16 | P6 | [x] |
| R-FE-22 | Sahifa: Dashboard — `InspectorDashboard` (Q-65). | 16-architecture §16 | P6 | [x] |
| R-FE-23 | Sahifa: `SuperAdminDashboard`. | 01 §1, 16 §16 | P2 | [x] |
| R-FE-24 | Backend `dashboard` moduli rol bo'yicha statistika qaytaradi (tarkibi — D-33). | 16-architecture §16, DECISIONS.md D-33 | P6 | [x] |
| R-FE-25 | Sahifa: namunalar (ro'yxat, yaratish, namuna sahifasi `ProtocolSection` bilan) (Q-24). | 16-architecture §16 | P4 | [x] |
| R-FE-26 | Sahifa: `/registry`. | 03-samples §3 | P4 | [x] |
| R-FE-27 | Sahifa: `/registry/:id`. | 03-samples §3 | P4 | [x] |
| R-FE-28 | Sahifa: moddalar. | 16-architecture §16 | P3 | [x] |
| R-FE-29 | Sahifa: reaktivlar. | 16-architecture §16 | P7 | [x] |
| R-FE-30 | Sahifa: `/reagents/journal`. | 06-reagents §6 | P7 | [x] |
| R-FE-31 | Sahifa: `/expenses`. | 06-reagents §6 | P7 | [x] |
| R-FE-32 | Sahifa: harorat. | 16-architecture §16 | P8 | [x] |
| R-FE-33 | Sahifa: stabilizatsiya. | 16-architecture §16 | P9 | [x] |
| R-FE-34 | Sahifa: `/companies` (faqat super_admin). | 02 §2, 16 §16 | P2 | [x] |
| R-FE-35 | Sahifa: `/logs` (faqat super_admin). | 11 §11, 16 §16 | P10 | [x] |
| R-FE-36 | Sahifa: `/activity` (lab_head/director/admin). | 11 §11, 16 §16 | P10 | [x] |
| R-FE-37 | Sahifa: `/users`. | 10 §10, 16 §16 | P2 | [x] |
| R-FE-38 | Sahifa: `/profile` (parol o'zgartirish, Telegram ulash/uzish). | 10 §10 | P2 | [x] |
| R-FE-39 | Ruxsatsiz rol himoyalangan yo'lga to'g'ridan-to'g'ri kirsa sahifa ochilmaydi. | 01 §1, 16 §16 | P2 | [x] |
| R-FE-40 | Top bar'da til almashtirgichi va NotificationBell. | 09 §9, 14 §14 | P1 | [x] |
| R-FE-41 | Access token faqat xotirada (Zustand, localStorage'ga yozilmaydi); sahifa yangilanganda refresh cookie orqali tiklanadi. | DECISIONS.md D-23 | P1 | [x] |
| R-FE-42 | Spec'da nomlanmagan yo'llar: `/samples(/:id)`, `/substances(/:id)`, `/reagents`, `/stability(/:id)`; kompaniya sahifalari super_admin'ga yopiq. | DECISIONS.md D-29 | P1 | [x] |
| R-FE-43 | Dashboard tarkibi: chemist — biriktirilgan namunalar statuslar bo'yicha; kontrolyor — o'z namunalari. | DECISIONS.md D-33 | P6 | [x] |
| R-FE-44 | Dashboard tarkibi: lab_head — biriktirish/tasdiq kutayotganlar, harorat alertlari, `low_stock`, `is_expired`, stabilizatsiya muddatlari; `admin` — LabHead dashboardi. | DECISIONS.md D-33 | P6 | [~] |
| R-FE-45 | Dashboard tarkibi: director — statuslar bo'yicha umumiy sonlar va yakunlanmagan protokollar. | DECISIONS.md D-33 | P6 | [x] |

## FLOW — Asosiy ish oqimi (E2E)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-FLOW-01 | E2E: kontrolyor namuna kiritadi (tur, lot, seriya) → `pending_assignment`. | 17-workflow §17 | P12 | [x] |
| R-FLOW-02 | E2E: lab_head kimyogarga biriktiradi → protokol avtomatik yaratiladi → kimyogarga xabar (ekran + real vaqt + Telegram). | 17-workflow §17 | P12 | [x] |
| R-FLOW-03 | E2E: kimyogar namuna sahifasida fayl yuklaydi → yuboradi → `submitted`. | 17-workflow §17 | P12 | [x] |
| R-FLOW-04 | E2E: lab_head tasdiqlaydi → namuna `approved`. | 17-workflow §17 | P12 | [x] |
| R-FLOW-05 | E2E: director protokolni yakunlaydi → `finalized`. | 17-workflow §17 | P12 | [x] |
| R-FLOW-06 | E2E: namuna reyestrda qidiriladi va fayli yuklab olinadi. | 17-workflow §17 | P12 | [x] |
| R-FLOW-07 | E2E: lab_head/director stabilizatsiya boshlaydi va checkpointlarni qo'lda belgilaydi. | 17-workflow §17 | P12 | [x] |
| R-FLOW-08 | E2E: fon jarayoni muddat yaqinlashganda/o'tganda bildirishnoma yuboradi. | 17-workflow §17 | P12 | [x] |
| R-FLOW-09 | E2E: kimyogar har checkpoint uchun natija kiritadi → barcha checkpointlar `completed` → study avtomatik `completed`. | 17-workflow §17, DECISIONS.md D-56 | P12 | [x] |
| R-FLOW-10 | E2E: rad etish oqimi — rad → protokol va namuna `rejected` (sabab saqlangan, xabarnomalar) → kimyogar faylni yangilab qayta yuboradi → `submitted` → tasdiq. | DECISIONS.md D-14 | P12 | [x] |
| R-FLOW-11 | E2E: `reagent`/`standard_substance` namunasi lab_head pasporti bilan protokolsiz `approved` bo'ladi. | 03-samples §3 | P12 | [x] |

## ANALYTICS — Xodimlar analitikasi (P13)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-ANALYTICS-01 | Ruxsatlar `analytics:view`, `analytics:team`, `analytics:company` katalogda; kontrolyor/chemist — view, lab_head — view+team, director — hammasi; admin/super_admin — yo'q. | DECISIONS.md D-159 | P13 | [x] |
| R-ANALYTICS-02 | Har rol × har analitika endpointi ruxsat matritsasi (ruxsat va taqiq); admin grant bilan ham 403. | DECISIONS.md D-159 | P13 | [x] |
| R-ANALYTICS-03 | Ierarxiya: lab_head faqat chemist/kontrolyor va o'zini, director lab_head/chemist/kontrolyor va o'zini ko'radi; chemist/kontrolyor faqat o'zini; doiradan tashqari — 403. | DECISIONS.md D-160 | P13 | [x] |
| R-ANALYTICS-04 | Tenant izolyatsiyasi: boshqa kompaniya xodimi 404, boshqa kompaniya ma'lumoti sonlarga tushmaydi; kesh kaliti tenant bo'yicha. | DECISIONS.md D-160, D-164 | P13 | [x] |
| R-ANALYTICS-05 | Davr: 7d/30d/90d/custom, custom validatsiyasi (format, mavjud sana, from ≤ to, ≤ 366 kun, kelajak emas) — 400. | DECISIONS.md D-161 | P13 | [x] |
| R-ANALYTICS-06 | Chemist ko'rsatkichlari: biriktirilgan, bajarilgan, jarayonda, rad etilgan, rad etish %, birinchi urinish %, qayta yuborishlar, o'rtacha bajarish muddati, muddati o'tgan checkpointlar, trend. | DECISIONS.md D-163 | P13 | [x] |
| R-ANALYTICS-07 | Kontrolyor ko'rsatkichlari: kiritgan, pasport yuklagan, tasdiqlangan/rad etilgan, o'rtacha kiritish→biriktirish. | DECISIONS.md D-163 | P13 | [x] |
| R-ANALYTICS-08 | Lab_head ko'rsatkichlari: tasdiqlagan/rad etgan, o'rtacha ko'rib chiqish, biriktirgan, navbat; director: yakunlagan, yakunlash kechikishi. | DECISIONS.md D-163 | P13 | [x] |
| R-ANALYTICS-09 | Kompaniya overview: KPI (oldingi davr bilan), voronka, rad sabablari ("ko'rsatilmagan"), turlar, TAT, kechikayotganlar, yuklama, harorat va stabilizatsiya kartalari. | DECISIONS.md D-163 | P13 | [x] |
| R-ANALYTICS-10 | Muddatlarda to'xtatilgan vaqt chiqarib tashlanadi (bajarish muddati, TAT). | DECISIONS.md D-162 | P13 | [x] |
| R-ANALYTICS-11 | Bo'sh davr va nolga bo'lish: sonlar 0, foiz va o'rtachalar `null`. | DECISIONS.md D-163 | P13 | [x] |
| R-ANALYTICS-12 | `GET /analytics/team` sahifalash va formulali ko'rsatkich bo'yicha saralash (null oxirida); `GET /analytics/users/:id/samples` sahifalash, status/natija filtri, namuna kodisiz. | DECISIONS.md D-163, D-84 | P13 | [x] |
| R-ANALYTICS-13 | Migratsiya `014_analytics.sql`: indekslar, view'lar, `analytics_net_hours()`; eski migratsiyalar o'zgarmagan. | DECISIONS.md D-164 | P13 | [x] |
| R-ANALYTICS-14 | Frontend: rolga qarab dashboard bloklari (director, lab_head, chemist/kontrolyor), `/me`, `/team`, `/team/:id`; ruxsatsiz rol — ForbiddenPage va so'rov yo'q. | DECISIONS.md D-165 | P13 | [x] |
| R-ANALYTICS-15 | SVG grafiklar (Line, Bar, Donut, StackedBar, Heatmap, Sparkline): aria, klaviatura, jadval muqobili, bo'sh/yuklanish/xato holatlari, token ranglari. | DECISIONS.md D-165 | P13 | [x] |
| R-ANALYTICS-16 | Davr tanlagich (URL'da) va almashtirishda yangi so'rov; oldingi davrga nisbatan ▲▼ foiz; (i) formula izohi; CSV eksport; uz/ru/en. | DECISIONS.md D-165 | P13 | [x] |

## P16 — TZ bo'shliqlari (namuna sanalari, reaktiv tasdiqlash va muddati, Telegram tugmalari, audit qidiruv, harorat snapshot)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-P16-01 | Namunada ixtiyoriy `arrival_date` (kelgan sana) va `expiry_date` (yaroqlilik muddati); muddat ishlab chiqarilgan sanadan oldin emas (Zod + DB CHECK). | TZ §3.1, DECISIONS.md D-168 | P16 | [x] |
| R-P16-02 | Yangi sanalar API (yaratish, detail, ro'yxat, reyestr) va UI (forma, ro'yxat ustuni, detail) da; `date` qiymatlari zona siljishisiz `YYYY-MM-DD`. | TZ §3.1, DECISIONS.md D-168 | P16 | [x] |
| R-P16-03 | Protokol `.docx` eksportida lot, seriya, ishlab chiqarilgan sana, yaroqlilik muddati, kelgan sana, analiz tugash sanasi chiqadi; namuna kodi yo'q (D-84). | TZ §3.1, DECISIONS.md D-84, D-168 | P16 | [x] |
| R-P16-04 | Reaktivda `approval_status` (`pending`/`approved`/`rejected`), `created_by`, `approved_by`, `approved_at`, `rejection_reason`; yangi reaktiv `pending`, migratsiyadan oldingi va ETL reaktivlari `approved`. | TZ §3.2, DECISIONS.md D-169 | P16 | [x] |
| R-P16-05 | Yangi reaktiv kiritilganda `reagent_pending_approval` xabarnomasi kompaniyaning `chemist` va `lab_head` rollariga (kirituvchidan tashqari). | TZ §3.2, DECISIONS.md D-169 | P16 | [x] |
| R-P16-06 | `POST /reagents/:id/approve` va `/reject` (sabab ≥5 belgi): holat, audit (`status_change`) va kirituvchiga `reagent_approved`/`reagent_rejected` xabarnomasi bir tranzaksiyada. | TZ §3.2, DECISIONS.md D-169 | P16 | [x] |
| R-P16-07 | Faqat `chemist` va `lab_head` tasdiqlaydi (boshqa rollar, individual grant bilan ham — 403); o'zi kiritgan reaktivni tasdiqlay olmaydi; faqat `pending` dan, takror/parallel qaror — 409; boshqa kompaniya — 404. | TZ §3.2, DECISIONS.md D-169 | P16 | [x] |
| R-P16-08 | Tasdiqlanmagan (`pending`/`rejected`) reaktivdan sarf (`out`) — 409 `REAGENT_NOT_APPROVED`; kirim, tuzatish, utilizatsiya mumkin. UI: holat belgisi, "Tasdiq kutayotganlar" filtri, tasdiqlash paneli, sarf modalida ogohlantirish. | TZ §3.2, DECISIONS.md D-169 | P16 | [x] |
| R-P16-09 | Kunlik `reagent_expiry` job: rad etilmagan, qoldig'i > 0 reaktivlar uchun muddatgacha 8..30 kun → `30`, 1..7 → `7`, ≤ 0 (7 kunlik catch-up) → `0` chegarasi; faqat eng shoshilinch chegara; kun — Asia/Tashkent. | TZ §3.2, DECISIONS.md D-170 | P16 | [x] |
| R-P16-10 | `reagent_expiring` xabarnomasi kompaniyaning `lab_head` va `admin` rollariga yagona `createNotification` orqali (ekran, Socket.IO, Telegram); boshqa kompaniyaga ketmaydi. | TZ §3.2, §4, DECISIONS.md D-170 | P16 | [x] |
| R-P16-11 | Dublikat yo'q: `reagent_expiry_notices` UNIQUE(reagent, threshold, expires_at) + `ON CONFLICT DO NOTHING`; `pg_try_advisory_xact_lock` — ko'p instansiyada bir marta; muddat o'zgarsa yangi sana uchun qayta ogohlantirish. | TZ §3.2, DECISIONS.md D-170 | P16 | [x] |
| R-P16-12 | `GET /reagents?expiringWithinDays=N` (1..365) va DTO `isExpiringSoon` (≤30 kun); UI "Muddati yaqin" tab va belgi. | TZ §3.2, DECISIONS.md D-170 | P16 | [x] |
| R-P16-13 | Telegram xabarnomasida rolga qarab tezkor tugmalar: `sample_created` → lab_head "Kimyogar biriktirish"; `protocol_submitted` → "Tasdiqlash"/"Rad etish"; reaktiv xabarlarida "Ko'rish" (WebApp `/reagents/:id`). `callback_data` = `cb:<16 belgi>` (≤64 bayt, ID/rol yo'q). | TZ §4, DECISIONS.md D-171 | P16 | [x] |
| R-P16-14 | Biriktirish: tugma kompaniyaning faol kimyogarlari ro'yxatini chiqaradi, tanlov `assignSample` servisi orqali (holat mashinasi, audit `telegram-bot`). | TZ §3.1, §4, DECISIONS.md D-171 | P16 | [x] |
| R-P16-15 | Protokolni tasdiqlash `approveProtocol` orqali; rad etish — sabab keyingi matnli xabardan (≥5 belgi, 10 daqiqa), `rejectProtocol` orqali; `/cancel` bekor qiladi. | TZ §3.1, §4, DECISIONS.md D-171 | P16 | [x] |
| R-P16-16 | Idempotentlik: yakuniy amal tokeni atomik `used_at`; takror/parallel bosish — "allaqachon bajarilgan"; servis xatosida token bo'shatiladi va tushunarli matn qaytadi. | TZ §4, DECISIONS.md D-171 | P16 | [x] |
| R-P16-17 | Har bosishda tekshiruv: chat = token egasining `telegram_chat_id`, foydalanuvchi va kompaniya faol, token kompaniyasi = foydalanuvchi kompaniyasi, rol ruxsati (`permissions.ts`), token muddati (72 soat); boshqa chat/kompaniya/rol — rad, holat o'zgarmaydi. | TZ §4, DECISIONS.md D-171 | P16 | [x] |
| R-P16-18 | Kontrolyor kiritgan biriktiriladigan namuna (reagent/standard_substance dan tashqari) uchun `sample_created` xabarnomasi kompaniyaning `lab_head`'lariga (ekran, Socket.IO, Telegram). | TZ §3.1, DECISIONS.md D-171 | P16 | [x] |
| R-P16-19 | Reyestr (audit qidiruvi) `chemistId` filtri (tahlilni bajargan kimyogar) mavjud nom, seriya, lot, sana oralig'i va tur filtrlari bilan AND, sahifalash; javobda kimyogar ismi; boshqa kompaniya kimyogari — bo'sh natija. | TZ §3.5, DECISIONS.md D-172 | P16 | [x] |
| R-P16-20 | `GET /registry/chemists` — kompaniya kimyogarlari (nofaollari belgisi bilan) barcha kompaniya rollariga; super_admin — 403. UI: reyestr filtrida "Kimyogar" tanlovi va ustun. | TZ §3.5, DECISIONS.md D-172 | P16 | [x] |
| R-P16-21 | `019_registry_search_indexes.sql`: tasdiqlangan namunalar bo'yicha qisman indekslar (kimyogar, seriya, lot, nom) va `users(company_id, role)`. | TZ §3.5, DECISIONS.md D-172 | P16 | [x] |
| R-P16-22 | Protokol yuborilganda (`POST /protocols/:id/submit` ixtiyoriy `{ sensorConfigId, analysisDate }`) tanlangan xonaning tahlil sanasi 12:00 (Asia/Tashkent) ga ±24 soat ichidagi eng yaqin harorat o'qishi protokolga snapshot sifatida yoziladi; tahlil sanasi: so'rov → `analysis_end` → bugun. | TZ §3.5, DECISIONS.md D-173 | P16 | [x] |
| R-P16-23 | Snapshot JSON nusxa: harorat jurnali o'zgarsa/o'chirilsa va protokol tasdiqlansa ham o'zgarmaydi; faqat (qayta) yuborishda yangilanadi. | TZ §3.5, DECISIONS.md D-173 | P16 | [x] |
| R-P16-24 | Yozuv topilmasa `no_reading`, xona tanlanmasa `no_room` ogohlantirishi saqlanadi va UI'da aniq ko'rsatiladi (yuborish bloklanmaydi); boshqa kompaniya sensori — 404, protokol holati o'zgarmaydi. | TZ §3.5, DECISIONS.md D-173 | P16 | [x] |
| R-P16-25 | UI: biriktirilgan kimyogar yuborishda faol xonani tanlaydi; protokol kartasida harorat yoki ogohlantirish; `.docx` eksportda "Xona harorati" qatori. | TZ §3.5, DECISIONS.md D-173 | P16 | [x] |

## P17 — Apparatlar, ND, moslik va ND bo'yicha avto-sarf (AI-siz)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-P17-01 | Reaktiv katalogi `reagent_items`: lot (`reagents`) kompaniya ichida normallashtirilgan nom bo'yicha elementga bog'lanadi (trigger ETL uchun ham); birlik oilasi mos kelmasa 422; `GET /reagents/items`. | TZ §3.2, DECISIONS.md D-174 | P17 | [x] |
| R-P17-02 | Birliklar: ml/l/mkl, g/kg/mg, dona konvertatsiyasi; TS va SQL ro'yxatlari paritetda. | DECISIONS.md D-174 | P17 | [x] |
| R-P17-03 | Apparatlar CRUD (nom, kategoriya, model, seriya, joylashuv, holat, kalibrlash muddati), audit, tenant izolyatsiyasi; yozish — lab_head/admin, o'qish — barcha kompaniya rollari. | TZ §3.3, DECISIONS.md D-175 | P17 | [x] |
| R-P17-04 | Kalibrlash muddati ogohlantirishi 30/7/0: advisory lock, dublikatsiz, `out_of_service` chiqarilgan, lab_head ga (Telegram ham). | TZ §3.3, DECISIONS.md D-175 | P17 | [x] |
| R-P17-05 | ND (kod, nom, versiya, holat, fayl R2) va talablar (apparat kategoriyasi / reaktiv + bir tahlil uchun miqdor va birlik); draft → approved → revise; approved da tahrirlash — 409. | TZ §3.2, §3.3, DECISIONS.md D-176 | P17 | [x] |
| R-P17-06 | Moslik `GET/POST /nd/:id/feasibility`: `canRun` va aniq sabablar (apparat yo'q / xizmatda / kalibrlash o'tgan; reaktiv yo'q / yetishmaydi (miqdor bilan) / barcha lotlar muddati o'tgan); faqat tasdiqlangan lotlar. | TZ §3.3, DECISIONS.md D-176 | P17 | [x] |
| R-P17-07 | Protokol yuborilganda ND normasi × tahlillar soni bo'yicha FEFO avto-sarf, birlik konvertatsiyasi; bir tahlil uchun bir marta (parallel va qayta yuborishda ham); manfiy qoldiq yo'q. | TZ §3.2, DECISIONS.md D-177 | P17 | [x] |
| R-P17-08 | Yetishmovchilik: mavjudi ayiriladi, `shortfall` saqlanadi, lab_head ga xabar (Telegram ham), yuborish bloklanmaydi. | TZ §3.2, §4, DECISIONS.md D-177 | P17 | [x] |
| R-P17-09 | Sarfni tasdiqlash (auto → confirmed) va tuzatish (sabab ≥5, farq omborga qaytadi yoki qo'shimcha ayiriladi, audit) — biriktirilgan kimyogar yoki lab_head. | TZ §3.2, DECISIONS.md D-177 | P17 | [x] |
| R-P17-10 | Kontrolyor reaktiv yaratadi (`reagents:create`); tasdiqlash chemist/lab_head da, o'zinikini emas. | TZ §2, §3.2, DECISIONS.md D-178 | P17 | [x] |
| R-P17-11 | UI: `/equipment` (ro'yxat, filtrlar, forma; `/equipment/:id`), `/nd` va `/nd/:id` (talablar draft da, holat, fayl, moslik paneli "bajarish mumkin/emas" + sabablar), protokolda ND va tahlillar soni, sarf paneli (tasdiqlash/tuzatish); sidebar va Telegram "Yana" menyusi, `equipment_<id>` deep link; uz/ru/en. | TZ §3.2, §3.3, §4, DECISIONS.md D-175..D-177 | P17 | [x] |

## P18 — AI-OCR yordamchi, metadata, peak fayllar, harorat taklifi, yagona tarix (TZ Addendum)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-P18-01 | AI infratuzilmasi: Claude API o'rami (timeout, retry faqat 429/5xx, o'z xato kodlari), model `AI_MODEL` env'dan; env yo'q — `GET /ai/status` `{enabled:false}`, endpointlar 503; kompaniya `ai_enabled` faqat super_admin (o'chiq — 403); `ai_extractions` jurnali (mazmun logga yozilmaydi). | Addendum §1, §3, DECISIONS.md D-179 | P18 | [x] |
| R-P18-02 | `POST /ai/extract/sample` (kontrolyor, lab_head) va `/reagent` (+chemist): nomi, seriya (majburiy kalit), ishlab chiqaruvchi, sanalar, miqdor+birlik, kelgan sana (+analiz tugash sanasi); har maydon qiymat + confidence, topilmasa null; reaktivda katalog nomi faqat taklif. | TZ §3.1, §3.2, Addendum A, DECISIONS.md D-180 | P18 | [x] |
| R-P18-03 | Xavfsizlik: JPEG/PNG/WEBP/PDF magic-byte, hajm va PDF sahifa limiti; hujjat matni ma'lumot (prompt), javob qat'iy sxemadan (ortiqcha maydon — failed); kompaniya kunlik va foydalanuvchi limiti — 429; rol 403. | Addendum §3, DECISIONS.md D-179, D-180 | P18 | [x] |
| R-P18-04 | Sana (dd.mm.yyyy, mm/yyyy → oy oxiri, yyyy-mm, oy nomi) va birlik (D-174) deterministik normallashtiriladi; sana-satr, UTC+5 siljishsiz; noma'lum birlik — null + low. | Addendum A, DECISIONS.md D-180 | P18 | [x] |
| R-P18-05 | Sifat fallback: `image_quality` poor/unreadable — maydonlar null, "Rasm sifati past — qayta suratga oling yoki qo'lda to'ldiring"; AI xatosi/timeout — 200 `failed`, 5xx va bloklangan forma yo'q; AI o'chiq bo'lsa qo'lda kiritish o'zgarishsiz. | Addendum B, §3, DECISIONS.md D-180 | P18 | [x] |
| R-P18-06 | Tasdiqlamaguncha DB o'zgarmaydi; saqlashda AI qiymati → yakuniy qiymat har maydon uchun (`ai_field_reviews`) va o'zgarganlar audit'ga (kim, qachon, maydon); ekstraksiya bir marta, shu kompaniya/foydalanuvchi/tur. | Addendum C, DECISIONS.md D-181 | P18 | [x] |
| R-P18-07 | ND dan AI: apparat va reaktiv normalari draft ND ga `source='ai'` qoralama sifatida; mos kelmaganlari sababi bilan; tasdiqlash insonda va tasdiqlashda AI → yakuniy diff; o'chirilgan AI talabi ham iz qoldiradi. | TZ §3.3, Addendum 3-bosqich, DECISIONS.md D-182 | P18 | [x] |
| R-P18-08 | Reaktiv lotiga seriya/lot, ishlab chiqaruvchi, ishlab chiqarilgan va kelgan sana (mavjudlari NULL). | Addendum A, DECISIONS.md D-183 | P18 | [x] |
| R-P18-09 | Protokolga apparat (P17 FK, "noma'lum" = null, oqim bloklanmaydi) va tahlil sanasi; protokol/peak fayllari va ND ga xomashyo nomi, seriya, sana, kimyogar, apparat metadata'si; backfill taxminsiz. | Addendum E, §3, DECISIONS.md D-184 | P18 | [x] |
| R-P18-10 | Peak fayllari (PDF/Word) — yuklash, ro'yxat, yuklab olish, o'chirish (draft/rejected); asosiy protokol fayllari `protocol_files` ga bog'landi (backfill, hech narsa yo'qolmaydi). | TZ §3.1, Addendum E, DECISIONS.md D-185 | P18 | [x] |
| R-P18-11 | Rad etish sabablari tarixi (`protocol_rejections`) qayta yuborishda saqlanadi; audit/tracking/joriy ustundan backfill. | Addendum §3, F, DECISIONS.md D-186 | P18 | [x] |
| R-P18-12 | Protokollar ro'yxati (xomashyo nomi, seriya, sana oralig'i, kimyogar, apparat/noma'lum, holat, peak), sahifalash, indekslar; reyestrda apparat filtri; kimyogar faqat o'zinikini, kompaniya izolyatsiyasi. | TZ §3.5, Addendum E, DECISIONS.md D-187 | P18 | [x] |
| R-P18-13 | Harorat: protokol tuzishda xona + tahlil sanasi bo'yicha harorat avtomatik taklif (D-173 mantiqi), me'yordan chiqqan va yozuv yo'q holatlari aniq; kimyogar xona/sanani o'zgartiradi; jurnalda me'yordan chiqqan belgi va filtr (P8). | Addendum D, 2-bosqich, DECISIONS.md D-188 | P18 | [x] |
| R-P18-14 | Yagona tarix `GET /history/{sample,reagent,nd}/:id`: reaktiv sarfi, AI maydon o'zgarishlari, rad etish sabablari, tasdiqlashlar — vaqt tartibida, ko'rish ruxsati bilan. | Addendum F, §3, DECISIONS.md D-189 | P18 | [x] |
| R-P18-15 | UI: namuna/reaktiv formalarida "Hujjatdan to'ldirish" (AI belgisi, low — ogohlantirish, past sifat xabari), ND da "Hujjatdan talablarni aniqlash", protokol yuborishda apparat/sana/harorat taklifi va peak fayllar, rad etish tarixi, "Protokollar" sahifasi, reyestr apparat filtri, tarix ko'rinishi, kompaniya AI flag'i; uz/ru/en; mobil/Telegram WebApp. | Addendum §2–§3, DECISIONS.md D-179..D-189 | P18 | [x] |
| R-P18-16 | CI da haqiqiy AI chaqirilmaydi (mock klient, fixture javoblar); `scripts/ai-smoke.ts` — haqiqiy kalit bilan qo'lda sinov (CI ga kirmaydi). | DECISIONS.md D-179 | P18 | [x] |

## P19 — OOS AI Copilot (ichki baza + tashqi bilim, TZ §3.4, Addendum §2 4-bosqich)

| ID | Talab | Manba | Faza | Holat |
|---|---|---|---|---|
| R-P19-01 | pgvector: migratsiya kengaytmani talab qiladi (yo'q bo'lsa tushunarli xato), izolyatsiya sxemalarida ishlaydi; CI `pgvector/pgvector:pg16`; deploy checklist'da `postgresql-16-pgvector`. | Addendum §2, DECISIONS.md D-190 | P19 | [x] |
| R-P19-02 | Embedding abstraksiyasi (Voyage standart, mock testlar uchun); kalit yo'q — FTS fallback, chat ishlaydi, "faqat matn qidiruv" belgisi; model va o'lcham har bo'lakda. | DECISIONS.md D-190 | P19 | [x] |
| R-P19-03 | Indekslash: DB navbati + worker; faqat tasdiqlangan protokol/peak/ND va yopilgan OOS; PDF matn, DOCX, skan — P18 OCR; idempotent, retry, failed, qayta indekslash buyrug'i va backfill. | TZ §3.4, DECISIONS.md D-191 | P19 | [x] |
| R-P19-04 | Har retrieval `company_id` bilan cheklangan (vektor va FTS); kompaniyalararo oqib chiqmasligi alohida testlar bilan. | DECISIONS.md D-192 | P19 | [x] |
| R-P19-05 | `peak_results` (RT, yuza, balandlik, %area, tailing, N, Rs): qo'lda va AI qoralama → inson tasdig'i; tasdiqlanmagan solishtirishga kirmaydi. | TZ §3.4, DECISIONS.md D-193 | P19 | [x] |
| R-P19-06 | Peak solishtirish kodda: RT siljishi, yuza og'ishi, RSD, simmetriya, N, Rs, yangi/yo'qolgan peaklar; tarix yo'q / bitta yugurish holatlari; natija LLM ga fakt sifatida. | TZ §3.4, Addendum §2, DECISIONS.md D-193 | P19 | [x] |
| R-P19-07 | OOS holatlari: inson ochadi (avto emas), jurnal (izohlar, holat), yopish faqat lab_head (ildiz sabab bilan); AI o'chiq bo'lsa ham ishlaydi; yopilganlar RAG ga. | TZ §3.4, DECISIONS.md D-194 | P19 | [x] |
| R-P19-08 | Chat: sessiyalar (OOS ga bog'liq yoki erkin), ilovalar (P18 fayl qoidalari), rol matritsasi (lab_head/chemist/admin yozadi, director o'qiydi, kontrolyor yo'q). | TZ §3.4, DECISIONS.md D-195 | P19 | [x] |
| R-P19-09 | Javob: ichki topilmalar manba havolalari bilan, peak bahosi, ehtimoliy sabablar, tekshiruv qadamlari, "ichki bazadan emas" belgili umumiy bilim; to'qilgan havola tashlanadi, topilmasa "topilmadi"; AI qaror chiqarmaydi; hujjat matni ma'lumot (injection). | TZ §3.4, Addendum §1, DECISIONS.md D-195 | P19 | [x] |
| R-P19-10 | Limitlar (kompaniya kunlik, foydalanuvchi rate, hajm), AI o'chiq/xato — aniq xabar, 5xx yo'q (503 faqat AI sozlanmaganda); har javob uchun manbalar, model, tokenlar audit'da. | Addendum §3, DECISIONS.md D-196 | P19 | [x] |
| R-P19-11 | UI: OOS ro'yxati/detail, chat (fayl, manba havolalari, peak solishtirish jadvali, "ichki baza"/"umumiy bilim" belgilari), peak natijalari va tasdiqlash, indekslash holati (lab_head/admin); mobil/WebApp; uz/ru/en. | TZ §3.4, DECISIONS.md D-193..D-196 | P19 | [x] |
| R-P19-12 | CI da haqiqiy API yo'q (mock embedding va LLM); `scripts/rag-smoke.ts` qo'lda. | DECISIONS.md D-197 | P19 | [x] |

## Holat izohlari

`[x]` bo'lmagan qatorlar sababi (faqat ishlov berilgan fazalar uchun). Faza yopilganda yangilanadi.

### P21 (deploydan oldingi xavfsizlik va tenant izolyatsiyasi)
- R-TENANT-11 `[x]` — barcha `src/modules/**` SQL so'rovlari qo'lda audit qilindi (company_id filtri, JOIN'lar, body'dagi boshqa resurs havolalari). Topilgan 2 kamchilik tuzatildi: stability checkpoint `assignedTo` boshqa kompaniya foydalanuvchisini qabul qilardi (ismi JOIN orqali ko'rinardi) va reaktiv tranzaksiyasi `protocolId` kompaniyaga tekshirilmasdi — endi 404 (`tenant-isolation.test.ts` › "D-12: body’dagi boshqa kompaniya havolalari rad etiladi").
- R-TENANT-10, R-TENANT-13 `[x]` — `backend/tests/tenant-isolation.test.ts`: A kompaniyasida har turdagi resurs, B tokeni bilan HAR tenant endpointi (jadval; 403/404, ro'yxatlarda A markeri yo'q) + nazorat (A o'zinikini ko'radi) + guard testi: ilovadagi har route jadvalda yoki asoslangan istisno ro'yxatida bo'lmasa test yiqiladi.
- R-ROLE-79 `[x]` — `backend/tests/role-matrix.test.ts`: matritsa guard middleware'larining o'zidan (`requireCompany`/`requireRole`/`requirePermission` metama'lumoti + `ROLE_PERMISSIONS`); har route × taqiqlangan rol → 403.
- R-SEC-06 `[x]`, R-SEC-07 `[x]` — `backend/tests/source-safety.test.ts`: AST bo'yicha butun `src/` (SQL shabloniga faqat `$N` o'rni yoki tayyor bo'lak; `logger.*` argumentlarida body/sarlavha/parol/token/mazmun yo'q) + linterning o'z sinovlari + ishlayotgan ilova loglarida parol/token yo'qligi.
- R-SEC-04 `[x]` (P22) — UUID route parametrlari markaziy `requireUuidParams` (`router.param`) bilan: companies, admin/users, substances, samples, registry, stability — noto'g'ri id 400 (Postgres 22P02 ga tayanmasdan); `POST /reagents/:id/documents` `docType` R2 ga yozishdan oldin, `GET /reagents/expenses/calendar` `month` (YYYY-MM) `validate()` bilan. Test: `backend/tests/validation-params.test.ts`.
- R-ARCH-04 `[x]` (P22) — `temperature.service` (sensor create/update/delete, `resolveAlert`), `telegram.service` (`unlinkTelegram`, `unlinkByChatId`), `/rag/reindex` — yozuv va audit `withTransaction()` ichida; rag SQL `rag.service.ts` ga ko'chirildi (controller/schemas bilan). Test: `backend/tests/audit-atomicity.test.ts` (audit trigger bilan yiqitilganda yozuv ham rollback).

### P20 (E2E — Playwright, `e2e/tests/`)
R-FLOW qatorlari E2E testlariga (test nomida R-ID) bog'langan; hammasi jonli ilovada (backend test rejimi + production build) o'tgan:
- R-FLOW-01, 02, 03, 04, 05, 06, 10 `[x]` — `sample-flow.spec.ts` › "R-FLOW-01..06, R-FLOW-10: namuna kiritishdan reyestrgacha (rad etish bilan)": kontrolyor AI (mock) + qo'lda → `pending_assignment`; lab_head xabar (qo'ng'iroq) → biriktirish → protokol avtomatik, kimyogarga real vaqtli toast (Socket.IO); kimyogar fayl + peak + apparat + ND + tahlillar soni → `submitted`; rad (sabab) → kimyogar sababni ko'radi, faylni almashtirib qayta yuboradi; tasdiq + rad tarixi; director yakunlaydi; reyestr qidiruvi va fayl yuklab olish (oxirgi versiya mazmuni tekshiriladi). R-FLOW-02 ning Telegram kanali E2E da o'chiq (tashqi API) — `backend/tests/telegram.test.ts` ("createNotification P6 oqimida Telegram kanali chaqiriladi") qoplaydi.
- R-FLOW-07, 09 `[x]` — `stability.spec.ts` › "R-FLOW-07, R-FLOW-09: tekshiruv boshlash, checkpoint belgilash, natijalar → study yakunlanadi" (checkpointga mas'ul kimyogar — D-53 UI'si shu fazada qo'shildi).
- R-FLOW-08 `[x]` — `stability.spec.ts` › "R-FLOW-08: fon job muddat o‘tgan va yaqinlashgan checkpointlar uchun xabar yuboradi" (haqiqiy `runStabilityReminderJob` server startida; xabar va `overdue` holati UI'da).
- R-FLOW-11 `[x]` — `passport.spec.ts` › "R-FLOW-11: reaktiv namunasi — …" va "R-FLOW-11: standart namuna — …" (protokolsiz `approved`, reyestrda pasport yuklab olinadi).
- Qo'shimcha E2E (checklist qatori yo'q, TZ bo'yicha): `reagents.spec.ts` (TZ §3.2), `nd-feasibility.spec.ts` (TZ §3.3), `temperature.spec.ts`, `oos.spec.ts`, `roles.spec.ts` (rol/403/izolyatsiya), `mobile.spec.ts` (390×844).

### P1
- R-SEC-04 `[~]` — `validate()` middleware va Zod tayyor; har endpoint'da qo'llanishi modullar bilan (P2+).
- R-ARCH-02 `[~]` — middleware va router ulash bor; Socket.IO (P6) va bot (P11) keyin. D-21: entry point `server.ts`.
- R-ARCH-04 `[~]` — `withTransaction()` bor va test qilingan; qoida har modulda qo'llanadi.
- R-ARCH-06 `[~]` — swagger konfiguratsiyasi bor; endpoint annotatsiyalari modullar bilan.
- R-ARCH-15 `[~]` — 14 modul papkasi bor; kod tegishli fazalarda.
- R-ARCH-21 `[~]` — migratsiya runner tayyor; baseline schema fayllari P2 dan.
- R-ARCH-61 `[~]` — `createApp()` testlangan; graceful shutdown uchun avtomatik test yo'q (qo'lda tekshirildi).
- R-FE-03, R-FE-04 `[~]` — `client.ts` va `useBootstrapAuth` bor; modul API/hook'lari tegishli fazalarda.
- R-FE-07 `[~]` — umumiy tiplar (`Role`, `User`, `ApiError`, `Paginated`); modul tiplari keyin.
- R-FE-08 `[x]` — D-153: komponentlar `frontend/src/ui` (har biri o'z testi bilan), NotificationBell `components/layout` (`frontend/tests/notifications.test.tsx`).

### P2a
- R-ROLE-04 `[~]` — `requireCompany` (super_admin → 403 `COMPANY_REQUIRED`) testlangan; modul endpointlariga ulanishi har fazada.
- R-ROLE-78, R-USER-08 `[~]` — `requirePermission` (rol katalogi ∪ `user_permissions`) testlangan; grant berish/olish UI va API, katalog — P2b (D-10).
- R-TENANT-03 `[~]` — P2 jadvallarida `company_id` bor; qolgan jadvallar o'z fazalarida.
- R-AUTH-20 `[~]` — nofaol kompaniya foydalanuvchisi login qila olmaydi, mavjud sessiya keyingi so'rovda bekor qilinadi (testlangan); kompaniyani nofaollashtirish amali P2b.
- R-AUTH-22 `[~]` — siyosat `assertPasswordPolicy` da (CLI'da qo'llanadi, testlangan); foydalanuvchi yaratish/parol o'zgartirish P2b.
- R-AUDIT-07, R-AUDIT-09 `[~]` — bitta `audit_log` va auth hodisalari yoziladi; CRUD/status/fayl hodisalari tegishli fazalarda, jurnal sahifalari P10.
- R-ARCH-14 `[~]` — birinchi modul (`auth`) to'rt fayl naqshida; qoida keyingi modullarga ham qo'llanadi.
- R-FE-18 `[x]` — LoginPage (forma, validatsiya, xatolar t() orqali, loading) testlangan; `useLogin`/`useLogout`, `TopBar` logout tugmasi tayyor.
- R-AUTH-01..04, R-AUTH-18, R-AUTH-19 `[x]` — login/logout/refresh/me, interceptor, Zustand authStore frontend va backend bilan to'liq ishlaydi va testlangan.

### P6
- R-SAMPLE-17 `[~]` — ekran + real vaqt testlangan; Telegram kanali P11 da (`setNotificationChannel`).
- R-NOTIF-21 `[~]` — yagona `createNotification()` DB yozuvi va socket push'ni bajaradi (testlangan); Telegram push P11 da shu kanal ro'yxatiga ulanadi.
- R-FE-44 `[~]` — biriktirish/tasdiq kutayotganlar va admin = LabHead testlangan; harorat alertlari, `low_stock`, `is_expired`, stabilizatsiya kartalari P7–P9 (D-131).

### Boshqa fazalar (P1 da oldindan qisman bajarilgan)
- R-FE-11/12/13/14/15/17 `[x]` — Sidebar elementlari va rol bo'yicha ko'rinishi (D-28) testlangan; sahifalarning o'zi tegishli fazada.
- R-REG-11/12 `[x]` — `/protocols`, `/protocols/:id` → `/registry` redirect testlangan.
- R-FE-39 `[~]` — frontend RoleRoute va backend `requireRole`/`requireCompany` testlangan; har sahifaning backend endpointlari tegishli fazalarda.
- R-I18N-05 `[~]` — ESLint `i18next/no-literal-string` pages/components'da error (testlangan); P12 da to'liq audit.
- R-I18N-06 `[x]` — uz/ru/en kalitlari parity testi har `npm run check` da ishlaydi.

### P4b
- R-PASS-*, R-FILE-* qatorlarining faza ustuni P5 (matn o'zgartirilmadi), lekin P4b da bajarildi (D-116).
- R-PASS-03 `[~]` — namuna pasporti `samples.passport_*` ustunlarida, alohida oqim (`samples.passport.*`); protokol pasporti (`protocols.passport_*`) P5 da — ajratilganligi o'shanda testlanadi.
- R-PASS-08 `[~]` — `sampleHooks.closeOpenProtocolsForSample` pasport orqali tasdiqlashda chaqiriladi (testlangan), lekin bo'sh: protocols jadvali P5 da.
- R-PASS-24 `[~]` — chemist reagent/standard uchun `pending` (policy unit-testi); amalda chemist bu namunalarni ko'rmaydi → API 404 (D-112, foydalanuvchi qarori).
- R-REG-08 `[~]` — pasport orqali tasdiqlangan namuna pasporti yuklab olinadi (testlangan); `finished_product` final protokol fayli `registryHooks.getFinalProtocolFile` (hozir `null` → 404) — P5.
- R-PROTO-32..36, 39, 40, 60, 61 `[~]` — P5b kodi va testlari bor (`backend/tests/protocols.extras.test.ts`), lekin test sarlavhasida R-ID yo'q; ID bo'yicha bog'langach `[x]` (OPEN_QUESTIONS "Texnik qarz").
- R-REG-15 `[~]` — `registryHooks.assertNoActiveStability` o'chirishda chaqiriladi va xato bersa o'chirish bekor (testlangan); stability_studies jadvali P9 da, hozir tekshiruv bo'sh.
- R-FILE-01 `[~]` — pasport R2 da (adapter, `files` jadvali); protokol (P5) va reaktiv (P7) hujjatlari o'z fazalarida. Testlar xotiradagi adapter bilan, haqiqiy R2 — qo'lda tekshiruv.

### P8–P10 (P16 da kod va testlar bo'yicha qayta tekshirildi)
- R-TEMP-*, R-ROLE-53..57: `backend/tests/temperature.test.ts` (RBAC, validatsiya, alert, xabarnoma, ingest, tenant), `frontend/tests/temperature.test.tsx`.
- R-TEMP-07 `[~]` — dashboard harorat alertlari kartasi uchun alohida test yo'q.
- R-TEMP-10, R-TEMP-16 — matni D-167 / D-139 bo'yicha yangilandi (ID saqlandi).
- R-STAB-*, R-ROLE-58..67, R-REG-15: `backend/tests/stability.test.ts`, `frontend/tests/stability.test.tsx`, `frontend/tests/sidebar.test.tsx`.
- R-STAB-08/16/21/22/35/37 `[~]` — kod bor (`stability.service.ts`), alohida test yo'q.
- R-ARCH-17 `[~]` — job `modules/stability/stability.job.ts` da (`jobs/` papkasi emas), testlangan.
- R-AUDIT-*, R-ROLE-07, R-ROLE-73..77: `backend/tests/audit.test.ts`, `frontend/tests/audit.test.tsx`.
- R-AUDIT-08 `[~]` — namuna `sample_tracking` va protokol imzolari bor; "to'liq tarix" UI testi yo'q. R-AUDIT-10 `[~]` — action/table/search filtrlari testlangan, sana filtri testi yo'q.

## Statistika

_`npm run checklist:stats` bilan hisoblanadi — qo'lda tahrirlamang._

### Bo'limlar bo'yicha

| Bo'lim | Jami | [x] | [~] | [ ] |
|---|---|---|---|---|
| ROLE — Rollar va ruxsat matritsasi | 79 | 79 | 0 | 0 |
| TENANT — Ko'p-kompaniyalilik | 16 | 16 | 0 | 0 |
| SAMPLE — Namunalar | 41 | 40 | 1 | 0 |
| PASS — Namuna pasporti | 25 | 23 | 2 | 0 |
| REG — Reyestr | 17 | 17 | 0 | 0 |
| PROTO — Protokollar | 62 | 48 | 14 | 0 |
| SUBST — Moddalar | 11 | 11 | 0 | 0 |
| REAG — Reaktivlar va Xarajat jurnali | 23 | 23 | 0 | 0 |
| TEMP — Harorat monitoringi | 18 | 17 | 1 | 0 |
| STAB — Stabilizatsiya | 37 | 31 | 6 | 0 |
| NOTIF — Xabarnomalar | 28 | 28 | 0 | 0 |
| USER — Foydalanuvchilar, Admin panel, Ruxsatlar | 18 | 18 | 0 | 0 |
| AUDIT — Audit va Faoliyat jurnali | 15 | 13 | 2 | 0 |
| FILE — Fayllarni saqlash | 11 | 10 | 1 | 0 |
| TG — Telegram | 18 | 18 | 0 | 0 |
| I18N — Ko'p tillilik | 9 | 8 | 1 | 0 |
| AUTH — Autentifikatsiya va xavfsizlik | 26 | 26 | 0 | 0 |
| SEC — Xavfsizlik choralari | 7 | 7 | 0 | 0 |
| ARCH — Texnik arxitektura (env, middleware, jadvallar, infratuzilma) | 85 | 76 | 7 | 2 |
| FE — Frontend sahifalar, yo'llar, Sidebar | 45 | 41 | 4 | 0 |
| FLOW — Asosiy ish oqimi (E2E) | 11 | 11 | 0 | 0 |
| ANALYTICS — Xodimlar analitikasi (P13) | 16 | 16 | 0 | 0 |
| P16 — TZ bo'shliqlari (namuna sanalari, reaktiv tasdiqlash va muddati, Telegram tugmalari, audit qidiruv, harorat snapshot) | 25 | 25 | 0 | 0 |
| P17 — Apparatlar, ND, moslik va ND bo'yicha avto-sarf (AI-siz) | 11 | 11 | 0 | 0 |
| P18 — AI-OCR yordamchi, metadata, peak fayllar, harorat taklifi, yagona tarix (TZ Addendum) | 16 | 16 | 0 | 0 |
| P19 — OOS AI Copilot (ichki baza + tashqi bilim, TZ §3.4, Addendum §2 4-bosqich) | 12 | 12 | 0 | 0 |
| **Jami** | 682 | 641 | 39 | 2 |

### Fazalar bo'yicha

| Faza | Jami | [x] | [~] | [ ] |
|---|---|---|---|---|
| P1 | 50 | 41 | 9 | 0 |
| P2 | 87 | 87 | 0 | 0 |
| P3 | 20 | 20 | 0 | 0 |
| P4 | 71 | 71 | 0 | 0 |
| P5 | 131 | 114 | 17 | 0 |
| P6 | 40 | 38 | 2 | 0 |
| P7 | 36 | 36 | 0 | 0 |
| P8 | 30 | 29 | 1 | 0 |
| P9 | 58 | 51 | 7 | 0 |
| P10 | 25 | 23 | 2 | 0 |
| P11 | 26 | 26 | 0 | 0 |
| P12 | 28 | 25 | 1 | 2 |
| P13 | 16 | 16 | 0 | 0 |
| P14 | 0 | 0 | 0 | 0 |
| P15 | 0 | 0 | 0 | 0 |
| P16 | 25 | 25 | 0 | 0 |
| P17 | 11 | 11 | 0 | 0 |
| P18 | 16 | 16 | 0 | 0 |
| P19 | 12 | 12 | 0 | 0 |
| **Jami** | 682 | 641 | 39 | 2 |
