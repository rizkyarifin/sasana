# Sasana — Project Context & Technical Specification

## 1. Product Overview
- **Name:** Sasana (Powered by Finsoft)
- **Type:** White-label B2B SaaS (Installable PWA) for boxing, Muaythai, martial arts, and fitness gyms in Indonesia.
- **Core Value Proposition:** "Bangun loyalitas member, fokus besarkan bisnis — biar kami yang urus sisi aplikasinya tanpa ribet."
- **Target Market:** Gym & martial arts studio owners in Indonesia who currently manage schedules, attendance, and memberships via WhatsApp, Instagram DM, or spreadsheets.
- **Language:** Bahasa Indonesia (UI & copywriting).
- **Stage:** Pre-Launch validation (no free trial; direct paid activation after owner sees their gym setup).

## 2. Pricing Tiers (Pre-Launch)
1. **Paket Starter** — Rp 150.000/bulan (Normal Rp 300.000)
   - Maksimal 150 member aktif, 1 akun Admin Gym.
   - White-label PWA, booking kelas, QR check-in, verifikasi pembayaran manual, setup awal dibantu tim Sasana.
   - Menerima **update fitur inti secara berkala**; *tidak termasuk* hak usul maupun voting roadmap pengembangan.
2. **Paket Premium** — Rp 300.000/bulan (Normal Rp 500.000)
   - Unlimited member aktif, Multi-Admin Gym.
   - Dashboard Analitik Owner & Export Laporan CSV, follow-up terjadwal H-7 & H-3.
   - **Eksklusif:** Prioritas support, serta **Hak Usul & Voting Roadmap Fitur Umum (Prioritas)** — masukan untuk pengembangan produk bersama bagi ekosistem sasana secara luas (bukan jasa *custom development* pribadi; prioritas & jadwal rilis ditentukan tim Sasana).
3. **Multi-Cabang** — Harga Khusus (CTA: "Diskusi Lebih Lanjut")
   - Unlimited member lintas cabang, laporan konsolidasi semua cabang, manajemen akses admin per cabang.
   - **Kustomisasi alur operasional & integrasi fitur khusus sesuai kebutuhan cabang**, pendampingan khusus tim Sasana, serta hak usul & voting roadmap fitur umum.

*Note on Legal:* Perbedaan antara **Usul & Voting Roadmap Umum** (Premium) vs. **Permintaan Fitur Khusus / Custom Development** (penyesuaian paket Multi-Cabang atau kesepakatan biaya tambahan terpisah) beserta ketentuan biaya tambahan hanya dicantumkan di Kebijakan Privasi & Syarat Ketentuan (bukan di halaman utama Pricing, Roadmap, maupun FAQ).

## 3. Tech Stack & Architecture
- **Frontend:** Next.js + Tailwind CSS + shadcn/ui (PWA installable, dark matte-obsidian athletic aesthetic).
- **Hosting:** Vercel (wildcard subdomain `*.sasana.id` or path-based routing `app.sasana.id/[slug]` for MVP).
- **Backend & DB:** Supabase (1 multi-tenant project for all gyms using `gym_id` + Row Level Security).
  - Auth: Google Login (primary, 1-click) + Email OTP.
  - Storage: Bukti transfer images (MUST compress client-side to WebP < 150 KB before upload).
  - Connection: Always use Supabase Transaction Pooler (Supavisor) for evening peak hours (17:00–20:30 WIB).
- **Notifications:** WhatsApp deep links (`wa.me`) for MVP (no push notifications or paid WA gateway yet).
- **Payments:** Manual QRIS / Bank Transfer with proof-of-payment image upload (0% commission, no payment gateway KYC needed for v1).

## 4. 3-Role Architecture & Core Flows
1. **Member:**
   - Branded home screen, package pricelist (with normal/strikethrough promo pricing & non-refundable notice), checkout with static QRIS/bank info + upload bukti transfer.
   - Weekly class schedule (Mon–Sat), Book/Cancel class, My Schedule, Membership status (remaining sessions/expiry), personal QR Check-in card.
2. **Admin Gym (Daily Operations):**
   - Today's attendance list + **Live Camera QR Check-in** (`html5-qrcode` or `@yudiel/react-qr-scanner`) + manual check-in by name search.
   - Payment approval queue (inspect uploaded transfer proof full-screen → Approve/Reject) + record Cash/walk-in payments.
   - CRUD Schedule management (with weekly repeat) & CRUD Package management.
   - Legacy member migration tool (manual input with custom remaining sessions & custom expiry date).
   - White-label branding settings (gym name, logo, primary color, WhatsApp number, payment info).
3. **Owner (Executive Dashboard):**
   - Monthly revenue & member growth charts, package revenue breakdown, monthly transaction log + CSV export.
   - Occupancy & peak hours analytics, expiring memberships list (H-7 / H-3) with 1-tap WA follow-up, Admin activity log.

## 5. Critical Gym Business Rules
- **Delayed Package Activation:** Approving payment sets `memberships.status = 'active'` with `starts_at = null` and `ends_at = null`. The 30-day validity starts automatically on the member's **first QR check-in**.
- **Unlimited Daily Cap:** Unlimited plans enforce `max_bookings_per_day = 1` inside a Postgres function to prevent double-booking and race conditions on the last seat.
- **Cancellation Window:** Configurable/simple rule (e.g., cancel ≥ 2 hours before class refunds session credit; < 2 hours forfeits credit).
- **In-App Browser Handling:** Detect Instagram/WhatsApp in-app browsers and show a small banner prompting users to open in Chrome/Safari to install the PWA and use the camera.

## 6. Core Database Schema (Supabase)
- `gyms`: `id, slug, name, logo_url, primary_color, whatsapp, payment_info, plan_tier`
- `profiles`: `user_id, gym_id, role (owner|admin|member), name, phone`
- `plans`: `id, gym_id, name, normal_price, price, duration_days, class_credits (null=unlimited), max_bookings_per_day, is_active`
- `memberships`: `id, gym_id, member_id, plan_id, status (pending|active|expired), proof_url, payment_method (transfer|cash), starts_at (nullable), ends_at (nullable)`
- `classes`: `id, gym_id, title, category, coach_name, starts_at, duration_min, capacity`
- `bookings`: `id, class_id, member_id, status (booked|cancelled|attended)` — `UNIQUE(class_id, member_id)`

## 7. Current Assets & Next Steps
- **Completed:** `sasana_landing.html` (complete B2B pre-launch landing page with interactive 3-role mobile simulator, 3-tier pricing, lead modal → WhatsApp, FAQ, and UU PDP Privacy Policy & ToS modal).
- **Immediate Actions:**
  1. Rename `sasana_landing.html` to `index.html`, replace placeholder WhatsApp number with real number, push to GitHub, and deploy to Vercel.
  2. Start cold WhatsApp & Instagram DM outreach to 20–30 target gyms.
  3. Build v1 production backend (Next.js + Supabase) once first pilot/paying gym commits, prioritizing: Member Booking, Admin QR Check-in, Payment Approval, and Legacy Member Input.