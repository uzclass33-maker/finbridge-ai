# FinBridge AI — MVP (v1) Texnik Topshiriq: 6 ta Assignment

> **Asosiy arxitektura qoidasi:** AI hech qachon arifmetika hisoblamaydi! Barcha balans tengligi, MHXS yig‘indilari, CFA koeffitsiyentlari, Altman $Z''$-Score va stress-testlar **100% deterministik Python (`pandas` / `numpy`)** orqali hisoblanadi. LLM (Gemini API, structured JSON) faqat noma’lum 1C schyotlarini tasniflashga yordam berish va tayyor raqamlar asosida tushunarli **Credit Memo** hamda tavsiya yozish uchun ishlatiladi.

---

## Assignment 1 — Synapse Analytics uslubidagi Enterprise FinTech Tanishtiruvchi Sayt (✅ Ushbu bosqichda bajarildi)
- **Maqsad:** Banklar, MMTlar, auditorlik firmalari va investorlarga FinBridge AI ning gibrid (ACCA/MHXS + CFA Skoring + On-Premise) imkoniyatlarini yuqori ishonchli Enterprise UI orqali tanishtirish.
- **Natija fayllari:** `index.html`, `styles.css`, `app.js`
- **Asosiy elementlar:**
  - Light-mode Enterprise FinTech dizayn tizimi (`#FFFFFF`, `#F6F8FA`, `#16202C`, `#3A6EC0`, `#4B89E2`).
  - Hero Bento Grid: jonli 1C → MHXS preview, Risk-siyosat versiyalari, AI Credit Memo tezkor javobi va Portfolio pulse.
  - Platforma arxitekturasi: On-Premise / Air-Gapped deployment, interaktiv `1C → ACCA → CFA → Qaror` zanjiri va Stress-test switcher.
  - 5 bo‘limli Use Cases + **Jonli CFA Kredit-Skoring Simulyatori** (kredit summasi, foiz, muddat, −20% tushum va +3% foiz shoki bilan real vaqtda DSCR, Debt/EBITDA, Z''-Score va Maksimal limit hisobi).
  - Mintaqaviy xarita va 2026-yilgi tasdiqlangan bozor/regulyator faktlari (PQ–282, MB 2026–2030 FinTech strategiyasi).

---

## Assignment 2 — 1C 8.3 Parseri, 21-sonli BHMS → MHXS Mapping va Validatsiya Dvigateli
- **Maqsad:** 1C 8.3 *Oborotno-saldovaya vedomost* (`.xlsx` / `.csv`) fayllarini avtomatik o‘qish va xalqaro MHXS (IFRS) formatiga o‘tkazish.
- **Asosiy vazifalar:**
  1. **1C 8.3 Parser (`parser_1c.py`):** Schyot kodi, nomi, boshlang‘ich qoldiq (D/K), davr aylanmasi (D/K) va oxirgi qoldiq (D/K) ustunlarini normallashtirish.
  2. **Statik Mapping (`bhms_to_ifrs_map.json`):**
     - Aktivlar: `0100 − 0200` → PPE (IAS 16); `2800–2900` → Inventories (IAS 2); `4000–4800` → Trade & Other Receivables; `5000–5500` → Cash & Cash Equivalents.
     - Majburiyat va Kapital: `6000–6700` → Trade & Other Payables; `6800` → Short-Term Debt; `7800` → Long-Term Debt; `8300–8700` → Total Equity (`8700` → Retained Earnings).
     - P&L: `9000` → Revenue; `9100` → COGS; `9400` → Operating Expenses (SG&A); `9600` → Finance Costs (Interest); `9800` → Income Tax.
  3. **Validatsiya va Audit Trail:** `Jami Aktivlar == Jami Majburiyatlar + Kapital` tekshiruvi (`> 0.1%` farqda ogohlantirish) va har bir MHXS qatorida qaysi 1C schyotlari jamlangani bo‘yicha to‘liq Audit Trail JSON.
- **Qabul mezoni:** Namuna 1C fayllarida balans farqini aniq tutishi va P&L / Balans / Cash Flow JSON chiqarishi.

---

## Assignment 3 — Deterministik CFA Credit Scoring, Stress-Test va Maksimal Limit Dvigateli
- **Maqsad:** Python (`pandas` / `numpy`) yordamida 0–1000 ballik tushuntiriladigan skoring va xavfsiz kredit limitini hisoblash.
- **Asosiy vazifalar:**
  1. **CFA koeffitsiyentlari (400 ball):** $\text{EBITDA}$, $\text{DSCR} = \frac{\text{EBITDA} - \text{Tax}}{\text{Principal} + \text{Interest}}$, $\text{Interest Coverage}$, $\text{Debt/EBITDA}$, $\text{Current Ratio}$, $\text{EBITDA Margin}$.
  2. **Stress-Test bloki (250 ball):**
     - Ssenariy A: Tushum `−20%`, o‘zgaruvchan xarajat `−20%`, doimiy xarajat o‘zgarishsiz → `DSCR_stress_A`.
     - Ssenariy B: Kredit foizi `+3%` → `DSCR_stress_B`.
     - Ikkala ssenariyda ham $\text{DSCR} \ge 1.1\text{x}$ bo‘lsa maksimal ball.
  3. **Defolt ehtimoli — Altman $Z''$-Score (200 ball):** $Z'' = 3.25 + 6.56 X_1 + 3.26 X_2 + 6.72 X_3 + 1.05 X_4$ ($> 5.85$ xavfsiz, $4.15–5.85$ kulrang, $< 4.15$ yuqori risk).
  4. **Bank ko‘chirmasi muqobil signallari (150 ball):** Oylik tushum variatsiya koeffitsiyenti, 1 ta xaridorga ulush (`> 40%` jarima) va manfiy kassa kunlari.
  5. **Yakuniy qaror va Limit:** `800–1000 (AAA/AA)`, `650–799 (A/BBB)`, `500–649 (BB/B)`, `< 500 (CCC/D)` hamda annuitet formulasi orqali $\text{DSCR} \ge 1.25\text{x}$ va $\text{Debt/EBITDA} \le 3.5\text{x}$ shartidagi **Maksimal xavfsiz kredit limiti**.
- **Qabul mezoni:** Barcha formulalar va chegara holatlari (`pytest`) uchun 100% unit-test qamrovi.

---

## Assignment 4 — Gibrid AI Qatlami (Gemini API Structured JSON)
- **Maqsad:** Arifmetikaga tegmasdan, faqat semantik mapping taklifi va matnli Credit Memo yaratish.
- **Asosiy vazifalar:**
  1. **Noma’lum schyotlar taklifchisi:** `bhms_to_ifrs_map.json` da topilmagan noodatiy 1C schyotlari uchun Pydantic/JSON schema asosida eng mos MHXS qatorini taklif qilish (foydalanuvchi tasdig‘i majburiy).
  2. **Bank-Ready Credit Memo generatori:** Python hisoblagan yakuniy raqamlar asosida bank kredit qo‘mitasi uchun izohli Memo va skoring `< 650` bo‘lganda tadbirkor uchun *"Reytingni oshirish rejasi"*ni generatsiya qilish.
- **Qabul mezoni:** AI chiqishida manba Python JSON raqamlaridan birorta og‘ish bo‘lmasligi (guardrail tekshiruvi).

---

## Assignment 5 — FastAPI Backend, PostgreSQL, PDF Eksport va On-Premise Docker
- **Maqsad:** Tizimni bank va audit firmalari serverida (on-premise) ishlaydigan API va PDF hisobot servisiga aylantirish.
- **Asosiy vazifalar:**
  1. **FastAPI + Pydantic + PostgreSQL:** Fayl yuklash, 4 ta kredit parametri (`summa`, `foiz`, `muddat`, `soha`), Audit Trail va natija tarixini saqlash endpointlari.
  2. **WeasyPrint PDF Eksport:** HTML shablondan chiroyli **Bank-Ready Credit Memo (PDF)** va tadbirkor uchun **Kredit Pasporti (PDF)** generatsiya qilish.
  3. **On-Premise Packaging:** `Dockerfile` va `docker-compose.yml` (tashqi bulutga chiqmasdan lokal konturda ishlash tayyorligi).
- **Qabul mezoni:** `POST /analyze` orqali 1C fayl yuborilib, 10 soniya ichida JSON + tayyor PDF yuklab olinishi.

---

## Assignment 6 — To‘liq Web Dashboard va Real 1C Pilot Sinovi
- **Maqsad:** End-to-end foydalanuvchi interfeysini bog‘lash va real bozor ma’lumotlarida tekshirish.
- **Asosiy vazifalar:**
  1. **Web Interfeys (Next.js + TailwindCSS + Recharts yoki Streamlit v1):** Fayl yuklash oynasi, shubhali/noma’lum 1C schyotlarini 1 klikda tasdiqlash jadvali, 0–1000 skoring dashboardi, Audit Trail drill-down va PDF yuklash tugmasi.
  2. **Pilot Sinovi (4-hafta):** 3–5 ta anonimlashtirilgan real 1C oborotka faylida test o‘tkazish, mahalliy auditor va tijorat banki kredit menejeridan fikr (feedback) yig‘ish hamda xatolarni tuzatish.
- **Qabul mezoni:** Real 1C faylida boshidan oxirigacha (`Yuklash → Mapping tasdiqlash → Skoring → PDF`) 10 daqiqadan kam vaqtda xatosiz ishlashi.
