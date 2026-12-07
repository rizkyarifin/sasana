// -----------------------------------------------------------------------
// SASANA — SHARED 3-ROLE MOBILE APP SIMULATOR (MEMBER | ADMIN GYM | OWNER)
// Used by both index.html (landing page) and demo.html (/demo/<slug>)
// -----------------------------------------------------------------------

let SIM_STORAGE_KEY = 'sasana_3role_sim_v5';
let DEMO_GYM_CONFIG = null;

const DAYS_SHORT = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const DAYS_FULL = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

const BRAND_PRESETS = [
  { id: 'arena', name: 'Arena Tinju', monogram: 'AT', ig: '@arenatinju.id', color: '#D99B16', address: 'Jl Tebet Raya No 22, Jakarta Selatan', bankHolder: 'ARENA TINJU INDONESIA', logo: null, hero: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80' },
  { id: 'garuda', name: 'Garuda Muaythai', monogram: 'GM', ig: '@garudamuaythai', color: '#E11D48', address: 'Jl Kemang Raya No 19, Jakarta Selatan', bankHolder: 'GARUDA MUAYTHAI CLUB', logo: null, hero: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800&q=80' },
  { id: 'karya', name: 'Karya BJJ', monogram: 'KB', ig: '@karyabjj.id', color: '#2563EB', address: 'Jl Radio Dalam No 88, Jakarta Selatan', bankHolder: 'KARYA BJJ ACADEMY', logo: null, hero: 'https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80' },
  { id: 'bara', name: 'Bara Fitness', monogram: 'BF', ig: '@barafitness.id', color: '#10B981', address: 'Jl Boulevard Kelapa Gading, Jakarta Utara', bankHolder: 'BARA FITNESS STUDIO', logo: null, hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80' }
];

const DISCIPLINE_HERO = {
  'Muay Thai': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
  'tinju': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
  'kickboxing': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
  'bela diri': 'https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80'
};

const SIM_ICONS = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M16 12h1"/><path d="M12 21v-1"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" x2="17" y1="12" y2="12"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  tag: '<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  sliders: '<line x1="4" x2="20" y1="21" y2="21"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="3" y2="3"/><circle cx="14" cy="21" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="3" r="2"/>',
  barChart: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/>',
  trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>'
};

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function copyToClipboard(text, label = 'Disalin') {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    simToast(label, 'info');
  } catch (e) {}
  document.body.removeChild(ta);
}

function sIcon(name, cls = 'w-4 h-4') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" class="${cls} shrink-0">${SIM_ICONS[name] || ''}</svg>`;
}

function getTodayIdx() { const d = new Date().getDay(); return d === 0 ? 0 : d - 1; }
function getOffsetDate(days) { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().split('T')[0]; }
function fmtRp(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }
function fmtJt(n) { return 'Rp ' + (Number(n || 0) / 1000000).toFixed(1).replace('.', ',') + ' jt'; }
function fmtK(n) { return (Number(n || 0) / 1000).toLocaleString('id-ID') + 'k'; }
function fmtDateId(str) {
  if (!str) return 'Aktif sejak latihan pertama';
  const m = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const p = str.split('-');
  return `${parseInt(p[2], 10)} ${m[parseInt(p[1], 10) - 1]} ${p[0]}`;
}
function discPct(norm, promo) { return norm > promo ? Math.round(((norm - promo) / norm) * 100) : 0; }
function nowTimeStr() { return new Date().toTimeString().slice(0, 5); }

function buildGeneralClasses(discipline = null) {
  const list = [];
  let id = 1;
  const add = (dayIndex, startTime, endTime, title, category, coach, booked = [], attended = []) => {
    list.push({ id: 'c_' + (id++), dayIndex, startTime, endTime, title, category, coach, capacity: 14, bookedMemberIds: booked, attendedMemberIds: attended });
  };

  if (discipline === 'Muay Thai') {
    [0, 2, 4].forEach(d => {
      add(d, '16:00', '17:30', 'Muaythai Basic', 'Muaythai', 'Coach Bima', ['m_andi', 'm_siti'], d === getTodayIdx() ? ['m_andi'] : []);
      add(d, '17:30', '19:00', 'Muaythai Padwork', 'Muaythai', 'Coach Reza', ['m_budi', 'm_andi', 'm_dimas'], []);
      add(d, '19:00', '20:30', 'Muaythai Conditioning', 'Conditioning', 'Coach Hendra', ['m_siti', 'm_dimas'], []);
    });
    [1, 3].forEach(d => {
      add(d, '16:00', '17:30', 'Kickboxing', 'Kickboxing', 'Coach Reza', ['m_andi'], []);
      add(d, '17:30', '19:00', 'Muaythai Clinch & Tech', 'Muaythai', 'Coach Bima', ['m_budi', 'm_siti'], []);
      add(d, '19:00', '20:30', 'Boxing for Muaythai', 'Boxing', 'Coach Hendra', ['m_dimas'], []);
    });
    add(5, '08:00', '09:30', 'Muaythai All Level', 'Muaythai', 'Coach Bima', ['m_budi', 'm_andi'], []);
    add(5, '09:30', '11:00', 'Conditioning & Core', 'Conditioning', 'Coach Reza', ['m_siti'], []);
    add(5, '16:00', '17:30', 'Technical Sparring', 'Sparring', 'Coach Hendra', ['m_andi', 'm_dimas'], []);
    return list;
  }

  if (discipline === 'tinju') {
    [0, 2, 4].forEach(d => {
      add(d, '16:00', '17:30', 'Boxing Basic', 'Boxing', 'Coach Reza', ['m_andi', 'm_siti'], d === getTodayIdx() ? ['m_andi'] : []);
      add(d, '17:30', '19:00', 'Boxing Padwork', 'Boxing', 'Coach Bima', ['m_budi', 'm_andi', 'm_dimas'], []);
      add(d, '19:00', '20:30', 'Boxing Conditioning', 'Conditioning', 'Coach Hendra', ['m_siti', 'm_dimas'], []);
    });
    [1, 3].forEach(d => {
      add(d, '16:00', '17:30', 'Heavy Bag & Footwork', 'Boxing', 'Coach Reza', ['m_andi'], []);
      add(d, '17:30', '19:00', 'Boxing Technique', 'Boxing', 'Coach Bima', ['m_budi', 'm_siti'], []);
      add(d, '19:00', '20:30', 'Technical Sparring', 'Sparring', 'Coach Hendra', ['m_dimas'], []);
    });
    add(5, '08:00', '09:30', 'Morning Boxing', 'Boxing', 'Coach Reza', ['m_budi', 'm_andi'], []);
    add(5, '09:30', '11:00', 'Conditioning & Agility', 'Conditioning', 'Coach Bima', ['m_siti'], []);
    add(5, '16:00', '17:30', 'Sparring Session', 'Sparring', 'Coach Hendra', ['m_andi', 'm_dimas'], []);
    return list;
  }

  if (discipline === 'kickboxing') {
    [0, 2, 4].forEach(d => {
      add(d, '16:00', '17:30', 'Kickboxing Basic', 'Kickboxing', 'Coach Reza', ['m_andi', 'm_siti'], d === getTodayIdx() ? ['m_andi'] : []);
      add(d, '17:30', '19:00', 'Kickboxing Padwork', 'Kickboxing', 'Coach Bima', ['m_budi', 'm_andi', 'm_dimas'], []);
      add(d, '19:00', '20:30', 'Fight Conditioning', 'Conditioning', 'Coach Hendra', ['m_siti', 'm_dimas'], []);
    });
    [1, 3].forEach(d => {
      add(d, '16:00', '17:30', 'Boxing Combinations', 'Boxing', 'Coach Reza', ['m_andi'], []);
      add(d, '17:30', '19:00', 'Muaythai & Kicks', 'Muaythai', 'Coach Bima', ['m_budi', 'm_siti'], []);
      add(d, '19:00', '20:30', 'Kickboxing Drills', 'Kickboxing', 'Coach Hendra', ['m_dimas'], []);
    });
    add(5, '08:00', '09:30', 'Kickboxing All Level', 'Kickboxing', 'Coach Reza', ['m_budi', 'm_andi'], []);
    add(5, '09:30', '11:00', 'Boxing Cardio', 'Boxing', 'Coach Bima', ['m_siti'], []);
    add(5, '16:00', '17:30', 'Light Sparring', 'Sparring', 'Coach Hendra', ['m_andi', 'm_dimas'], []);
    return list;
  }

  if (discipline === 'bela diri') {
    [0, 2, 4].forEach(d => {
      add(d, '16:00', '17:30', 'MMA Striking', 'Muaythai', 'Coach Bima', ['m_andi', 'm_siti'], d === getTodayIdx() ? ['m_andi'] : []);
      add(d, '17:30', '19:00', 'Grappling / BJJ', 'Grappling', 'Coach Reza', ['m_budi', 'm_andi', 'm_dimas'], []);
      add(d, '19:00', '20:30', 'Fight Conditioning', 'Conditioning', 'Coach Hendra', ['m_siti', 'm_dimas'], []);
    });
    [1, 3].forEach(d => {
      add(d, '16:00', '17:30', 'Boxing Basic', 'Boxing', 'Coach Reza', ['m_andi'], []);
      add(d, '17:30', '19:00', 'No-Gi Grappling', 'Grappling', 'Coach Bima', ['m_budi', 'm_siti'], []);
      add(d, '19:00', '20:30', 'Kickboxing & Takedown', 'Kickboxing', 'Coach Hendra', ['m_dimas'], []);
    });
    add(5, '08:00', '09:30', 'Boxing & Muaythai', 'Boxing', 'Coach Reza', ['m_budi', 'm_andi'], []);
    add(5, '09:30', '11:00', 'Open Mat Grappling', 'Grappling', 'Coach Bima', ['m_siti'], []);
    add(5, '16:00', '17:30', 'Technical Sparring', 'Sparring', 'Coach Hendra', ['m_andi', 'm_dimas'], []);
    return list;
  }

  // Default (landing page)
  [0, 2, 4].forEach(d => {
    add(d, '16:00', '17:30', 'Muaythai', 'Muaythai', 'Coach Bima', ['m_andi', 'm_siti'], d === getTodayIdx() ? ['m_andi'] : []);
    add(d, '17:30', '19:00', 'Boxing', 'Boxing', 'Coach Reza', ['m_budi', 'm_andi', 'm_dimas'], []);
    add(d, '19:00', '20:30', 'Conditioning', 'Conditioning', 'Coach Hendra', ['m_siti', 'm_dimas'], []);
  });
  [1, 3].forEach(d => {
    add(d, '16:00', '17:30', 'Kickboxing', 'Kickboxing', 'Coach Reza', ['m_andi'], []);
    add(d, '17:30', '19:00', 'Grappling', 'Grappling', 'Coach Bima', ['m_budi', 'm_siti'], []);
    add(d, '19:00', '20:30', 'Boxing', 'Boxing', 'Coach Hendra', ['m_dimas'], []);
  });
  add(5, '08:00', '09:30', 'Boxing', 'Boxing', 'Coach Reza', ['m_budi', 'm_andi'], []);
  add(5, '09:30', '11:00', 'Muaythai', 'Muaythai', 'Coach Bima', ['m_siti'], []);
  add(5, '16:00', '17:30', 'Sparring', 'Sparring', 'Coach Hendra', ['m_andi', 'm_dimas'], []);
  return list;
}

function demoConfigSignature(cfg) {
  if (!cfg) return '';
  return JSON.stringify([cfg.name, cfg.short, cfg.color, cfg.logo, cfg.logoBg, cfg.hero, cfg.ig, cfg.address, cfg.hours, cfg.plans, cfg.classes]);
}

function getDefaultSimState() {
  const base = {
    presetId: 'arena',
    configSig: '',
    role: 'member', // 'member' | 'admin' | 'owner'
    memberTab: 'beranda',
    adminTab: 'hari_ini',
    adminMemberSub: 'approvals',
    ownerTab: 'ringkasan',
    ownerMonth: '2026-12',
    ownerSelectedBarIdx: 5, // Des 2026
    ownerTxFilter: 'Semua',
    ownerTxSearch: '',
    selectedDay: getTodayIdx(),
    catFilter: 'Semua',
    adminSchedDay: getTodayIdx(),

    gym: {
      name: 'Arena Tinju',
      monogram: 'AT',
      ig: '@arenatinju.id',
      color: '#D99B16',
      address: 'Jl Tebet Raya No 22, Jakarta Selatan',
      hours: '',
      whatsapp: '6281234567890',
      bankName: 'BCA',
      bankAccount: '8820 1144 90',
      bankHolder: 'ARENA TINJU INDONESIA',
      logo: null,
      logoBg: 'white',
      hero: BRAND_PRESETS[0].hero
    },

    plans: [
      { id: 'p_1x', name: '1x Drop-in', normalPrice: 125000, price: 110000, credits: 1, maxPerDay: null, active: true },
      { id: 'p_4x', name: 'Paket 4 Sesi', normalPrice: 400000, price: 335000, credits: 4, maxPerDay: null, active: true },
      { id: 'p_8x', name: 'Paket 8 Sesi', normalPrice: 700000, price: 565000, credits: 8, maxPerDay: null, active: true },
      { id: 'p_12x', name: 'Paket 12 Sesi', normalPrice: 900000, price: 699000, credits: 12, maxPerDay: null, active: true },
      { id: 'p_unlim', name: 'Unlimited', normalPrice: 1150000, price: 850000, credits: null, maxPerDay: 1, active: true }
    ],

    members: [
      { id: 'm_budi', code: 'AT-2026-0042', name: 'Budi Santoso', phone: '6281298765432', planName: 'Paket 8 Sesi', status: 'active', credits: 8, maxPerDay: null, startsAt: null, endsAt: null, isMe: true },
      { id: 'm_andi', code: 'AT-2026-0018', name: 'Andi Pratama', phone: '6281311223344', planName: 'Paket 12 Sesi', status: 'active', credits: 2, maxPerDay: null, startsAt: getOffsetDate(-25), endsAt: getOffsetDate(5), isMe: false },
      { id: 'm_siti', code: 'AT-2026-0029', name: 'Siti Rahma', phone: '6281555667788', planName: 'Unlimited', status: 'active', credits: null, maxPerDay: 1, startsAt: getOffsetDate(-26), endsAt: getOffsetDate(4), isMe: false },
      { id: 'm_dimas', code: 'AT-2026-0035', name: 'Dimas Saputra', phone: '6281799887766', planName: 'Paket 4 Sesi', status: 'active', credits: 1, maxPerDay: null, startsAt: getOffsetDate(-27), endsAt: getOffsetDate(3), isMe: false },
      { id: 'm_rina', code: 'AT-2026-0051', name: 'Rina Wijaya', phone: '6281822334455', planName: 'Unlimited', status: 'pending', credits: 0, maxPerDay: 1, startsAt: null, endsAt: null, isMe: false }
    ],

    transactions: [
      { id: 'tx_101', invoice: 'INV-2612-041', month: '2026-12', memberId: 'm_rina', memberName: 'Rina Wijaya', planId: 'p_unlim', planName: 'Unlimited', amount: 850000, method: 'Transfer BCA', date: '06 Des 2026, 16:40', status: 'Menunggu', validatedBy: null, proofType: 'mbca', proofUrl: null },
      { id: 'tx_102', invoice: 'INV-2612-040', month: '2026-12', memberId: 'm_andi', memberName: 'Andi Pratama', planId: 'p_12x', planName: 'Paket 12 Sesi', amount: 699000, method: 'QRIS', date: '05 Des 2026, 19:12', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_103', invoice: 'INV-2612-039', month: '2026-12', memberId: 'm_siti', memberName: 'Siti Rahma', planId: 'p_unlim', planName: 'Unlimited', amount: 850000, method: 'Transfer BCA', date: '04 Des 2026, 14:25', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_104', invoice: 'INV-2612-038', month: '2026-12', memberId: 'm_dimas', memberName: 'Dimas Saputra', planId: 'p_8x', planName: 'Paket 8 Sesi', amount: 565000, method: 'QRIS', date: '02 Des 2026, 17:50', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_105', invoice: 'INV-2612-037', month: '2026-12', memberId: 'm_budi', memberName: 'Budi Santoso', planId: 'p_8x', planName: 'Paket 8 Sesi', amount: 565000, method: 'Transfer BCA', date: '01 Des 2026, 10:15', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_091', invoice: 'INV-2611-088', month: '2026-11', memberId: 'm_siti', memberName: 'Siti Rahma', planId: 'p_unlim', planName: 'Unlimited', amount: 850000, method: 'Transfer BCA', date: '24 Nov 2026, 15:10', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_092', invoice: 'INV-2611-085', month: '2026-11', memberId: 'm_andi', memberName: 'Andi Pratama', planId: 'p_12x', planName: 'Paket 12 Sesi', amount: 699000, method: 'QRIS', date: '18 Nov 2026, 18:40', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_093', invoice: 'INV-2611-079', month: '2026-11', memberId: 'm_dimas', memberName: 'Dimas Saputra', planId: 'p_4x', planName: 'Paket 4 Sesi', amount: 335000, method: 'QRIS', date: '11 Nov 2026, 16:05', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_081', invoice: 'INV-2610-064', month: '2026-10', memberId: 'm_siti', memberName: 'Siti Rahma', planId: 'p_unlim', planName: 'Unlimited', amount: 850000, method: 'Transfer BCA', date: '22 Okt 2026, 11:30', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null },
      { id: 'tx_082', invoice: 'INV-2610-059', month: '2026-10', memberId: 'm_budi', memberName: 'Budi Santoso', planId: 'p_4x', planName: 'Paket 4 Sesi', amount: 335000, method: 'QRIS', date: '14 Okt 2026, 19:20', status: 'Lunas', validatedBy: 'Admin Gym', proofType: 'mbca', proofUrl: null }
    ],

    monthlyHistory: [
      { key: '2026-07', label: 'Jul', baseRevenue: 14200000, members: 48, occupancy: 64, retention: 76 },
      { key: '2026-08', label: 'Agu', baseRevenue: 16800000, members: 56, occupancy: 69, retention: 79 },
      { key: '2026-09', label: 'Sep', baseRevenue: 18400000, members: 63, occupancy: 72, retention: 81 },
      { key: '2026-10', label: 'Okt', baseRevenue: 21500000, members: 74, occupancy: 76, retention: 84 },
      { key: '2026-11', label: 'Nov', baseRevenue: 24800000, members: 82, occupancy: 79, retention: 86 },
      { key: '2026-12', label: 'Des', baseRevenue: 26200000, members: 91, occupancy: 84, retention: 89 }
    ],

    auditLogs: [
      { time: '19:12', actor: 'Admin Gym', action: 'Menyetujui pembayaran Andi Pratama (Paket 12 Sesi)' },
      { time: '18:05', actor: 'Admin Gym', action: 'Scan QR Check-in Andi Pratama — Kelas Muaythai' },
      { time: '15:30', actor: 'Admin Gym', action: 'Memperbarui kapasitas kelas Boxing menjadi 14 slot' }
    ],

    classes: buildGeneralClasses()
  };

  if (DEMO_GYM_CONFIG) {
    const cfg = DEMO_GYM_CONFIG;
    const displayName = cfg.short || cfg.name || 'Sasana Gym';
    const monogram = cfg.monogram || displayName.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    base.presetId = 'custom';
    base.configSig = demoConfigSignature(cfg);
    base.gym.name = displayName;
    base.gym.monogram = monogram;
    base.gym.color = cfg.color || '#D99B16';
    base.gym.logo = cfg.logo || null;
    base.gym.logoBg = cfg.logoBg || 'white';
    base.gym.ig = cfg.ig || '';
    base.gym.address = cfg.address || '';
    base.gym.hours = cfg.hours || '';
    base.gym.bankHolder = displayName.toUpperCase();
    base.gym.hero = cfg.hero || DISCIPLINE_HERO[cfg.discipline] || BRAND_PRESETS[0].hero;
    base.classes = Array.isArray(cfg.classes) && cfg.classes.length
      ? cfg.classes.map((c, idx) => ({
          id: c.id || ('cc_' + (idx + 1)),
          dayIndex: c.dayIndex,
          startTime: c.startTime,
          endTime: c.endTime,
          duration: c.duration || '90 mnt',
          title: c.title,
          category: c.category || 'Muaythai',
          coach: c.coach || 'Trainer',
          capacity: c.capacity || 14,
          bookedMemberIds: Array.isArray(c.bookedMemberIds) ? [...c.bookedMemberIds] : [],
          attendedMemberIds: Array.isArray(c.attendedMemberIds) ? [...c.attendedMemberIds] : []
        }))
      : buildGeneralClasses(cfg.discipline || null);
    if (Array.isArray(cfg.plans) && cfg.plans.length) {
      base.plans = cfg.plans;
      const eightPlan = cfg.plans.find(p => p.credits === 8) || cfg.plans[Math.min(2, cfg.plans.length - 1)];
      if (eightPlan) {
        base.members[0].planName = eightPlan.name;
        base.members[0].credits = eightPlan.credits;
      }
    }
    base.members = base.members.map(m => ({
      ...m,
      code: m.code.replace(/^AT-/, `${monogram}-`)
    }));
  }

  return base;
}

let sim = null;
let simCameraStream = null;
let simDraftProof = { type: null, url: null };

function loadSimState() {
  try {
    const raw = localStorage.getItem(SIM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // If gym JSON was updated (new logo/color/plans), refresh state so changes show immediately
      if (DEMO_GYM_CONFIG && parsed.configSig !== demoConfigSignature(DEMO_GYM_CONFIG)) {
        return getDefaultSimState();
      }
      return parsed;
    }
  } catch (e) {}
  return getDefaultSimState();
}
function saveSimState() { try { localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(sim)); } catch (e) {} }
function resetSimState() {
  try { localStorage.removeItem(SIM_STORAGE_KEY); } catch (e) {}
  sim = getDefaultSimState();
  saveSimState();
  renderAllSim();
  simToast('Simulasi dikembalikan ke awal.', 'info');
}
function getMe() { return sim.members.find(m => m.isMe) || sim.members[0]; }
function getPendingTxs() { return sim.transactions.filter(t => t.status === 'Menunggu'); }
function addAuditLog(action) {
  sim.auditLogs.unshift({ time: nowTimeStr(), actor: 'Admin Gym', action });
  if (sim.auditLogs.length > 12) sim.auditLogs.pop();
}

function parseHexRgb(hex) {
  const clean = String(hex || '#D99B16').trim().replace(/^#/, '');
  const full = clean.length === 3 ? clean.split('').map(x => x + x).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 217, g: 155, b: 22 };
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function hexToRgba(hex, alpha) {
  const { r, g, b } = parseHexRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function relativeLuminance({ r, g, b }) {
  const toLinear = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function lightenForDarkBg({ r, g, b }, mix = 0.42) {
  const nr = Math.round(r + (250 - r) * mix);
  const ng = Math.round(g + (250 - g) * mix);
  const nb = Math.round(b + (250 - b) * mix);
  return `rgb(${nr}, ${ng}, ${nb})`;
}

function applySimBranding() {
  const raw = (sim && sim.gym && sim.gym.color) ? sim.gym.color : '#D99B16';
  const rgb = parseHexRgb(raw);
  const hex = `#${[rgb.r, rgb.g, rgb.b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
  const lum = relativeLuminance(rgb);
  const fg = lum >= 0.30 ? '#09090B' : '#FAFAFA';
  const accentText = lum < 0.08 ? lightenForDarkBg(rgb, 0.42) : hex;

  document.documentElement.style.setProperty('--sim-accent', hex);
  document.documentElement.style.setProperty('--sim-accent-fg', fg);
  document.documentElement.style.setProperty('--sim-accent-text', accentText);
  document.documentElement.style.setProperty('--sim-accent-soft', hexToRgba(hex, 0.12));
  document.documentElement.style.setProperty('--sim-accent-border', hexToRgba(hex, 0.30));
}

function applyBrandPreset(presetId) {
  const p = BRAND_PRESETS.find(x => x.id === presetId);
  if (!p) return;
  sim.presetId = p.id;
  sim.gym.name = p.name;
  sim.gym.monogram = p.monogram;
  sim.gym.ig = p.ig;
  sim.gym.color = p.color;
  sim.gym.address = p.address;
  sim.gym.bankHolder = p.bankHolder;
  sim.gym.logo = p.logo || null;
  sim.gym.hero = p.hero;
  saveSimState();
  renderAllSim();
  simToast(`Brand diubah ke ${p.name}`, 'info');
}

function runScenario(num) {
  simCloseSheet();
  if (num === 1) {
    sim.role = 'member';
    sim.memberTab = 'beranda';
    saveSimState();
    renderAllSim();
    openSimCheckout(sim.plans[sim.plans.length - 1].id);
  } else if (num === 2) {
    sim.role = 'admin';
    sim.adminTab = 'hari_ini';
    saveSimState();
    renderAllSim();
    openSimQrScanner();
  } else if (num === 3) {
    sim.role = 'owner';
    sim.ownerTab = 'ringkasan';
    saveSimState();
    renderAllSim();
    simToast('Mode Owner: klik grafik atau buka Transaksi & Analitik.', 'info');
  }
}

function simSwitchRole(r) { simStopCam(); sim.role = r; saveSimState(); renderAllSim(); }
function simSwitchMemTab(t) { sim.memberTab = t; saveSimState(); renderAllSim(); }
function simSwitchAdmTab(t) { sim.adminTab = t; saveSimState(); renderAllSim(); }
function simSwitchOwnTab(t) { sim.ownerTab = t; saveSimState(); renderAllSim(); }

function simToast(msg, type = 'success') {
  const root = document.getElementById('sim-toast-root');
  if (!root) return;
  const el = document.createElement('div');
  const cls = type === 'error'
    ? 'border-rose-500/40 bg-[#1B1114]/95 text-rose-200'
    : (type === 'info' ? 'border-white/12 bg-[#161619]/95 text-chalk' : 'border-emerald-500/35 bg-[#0F1B15]/95 text-emerald-200');
  el.className = `pointer-events-auto px-3.5 py-2.5 rounded-xl border backdrop-blur-md shadow-xl text-[11px] font-medium animate-fade-in ${cls}`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.2s'; setTimeout(() => el.remove(), 220); }, 2800);
}

function simStopCam() {
  if (simCameraStream) { simCameraStream.getTracks().forEach(t => t.stop()); simCameraStream = null; }
}
function simOpenSheet(html) {
  document.getElementById('sim-sheet-body').innerHTML = html;
  document.getElementById('sim-sheet-root').classList.remove('hidden');
}
function simCloseSheet() {
  simStopCam();
  const root = document.getElementById('sim-sheet-root');
  if (root) root.classList.add('hidden');
}
function simHandleSheetBackdrop(e) { if (e.target.id === 'sim-sheet-root') simCloseSheet(); }

function makeQrSvg(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) { h = ((h << 5) - h) + seed.charCodeAt(i); h |= 0; }
  const n = 23;
  let r = '';
  const finder = (row, col) => (row < 7 && col < 7) || (row < 7 && col >= n - 7) || (row >= n - 7 && col < 7);
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      let on = false;
      if (finder(row, col)) {
        const lr = row < 7 ? row : row - (n - 7);
        const lc = col < 7 ? col : col - (n - 7);
        on = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        on = (Math.floor(Math.abs(Math.sin(h + row * 31 + col * 17) * 10000)) % 2) === 0;
      }
      if (on) r += `<rect x="${col}" y="${row}" width="1" height="1" fill="#09090B"/>`;
    }
  }
  return `<svg viewBox="0 0 ${n} ${n}" class="w-full h-full" shape-rendering="crispEdges">${r}</svg>`;
}

function renderGymAvatar() {
  const mono = escapeHtml(sim.gym.monogram || 'GY');
  if (sim.gym.logo) {
    const bgCls = sim.gym.logoBg === 'dark'
      ? 'bg-obsidian/90 border border-white/15 p-1'
      : 'bg-white ring-1 ring-black/10 p-1';
    return `<div class="w-12 h-12 rounded-2xl ${bgCls} shadow-lg flex items-center justify-center overflow-hidden shrink-0">
      <img src="${escapeAttr(sim.gym.logo)}" alt="${escapeAttr(sim.gym.name)}" class="w-full h-full object-contain" onerror="this.parentElement.className='w-12 h-12 rounded-2xl bg-obsidian/90 border sim-border-soft shadow-lg flex items-center justify-center shrink-0';this.parentElement.innerHTML='<span class=&quot;font-display text-lg font-extrabold sim-text&quot;>${mono}</span>'" />
    </div>`;
  }
  return `<div class="w-11 h-11 rounded-2xl bg-obsidian/85 backdrop-blur-md border sim-border-soft shadow-lg flex items-center justify-center font-display text-base font-extrabold sim-text shrink-0">${mono}</div>`;
}

function renderMbcaCard(amount, sender, dateStr = '06 Des 2026, 20:04 WIB') {
  return `
    <div class="bg-white text-zinc-900 rounded-xl overflow-hidden border border-zinc-200 text-left">
      <div class="bg-[#005CAA] text-white px-3.5 py-2.5 flex items-center justify-between">
        <span class="font-extrabold text-xs">m-BCA</span>
        <span class="text-[9px] font-semibold bg-white/15 px-1.5 py-0.5 rounded">m-Transfer</span>
      </div>
      <div class="p-3.5">
        <div class="text-center pb-2.5 border-b border-dashed border-zinc-300">
          <p class="text-[11px] font-bold text-emerald-700">Transfer Berhasil</p>
          <p class="text-[9px] text-zinc-500 mt-0.5">${escapeHtml(dateStr)}</p>
          <p class="font-mono-num text-xl font-bold text-zinc-900 mt-1">${fmtRp(amount)}</p>
        </div>
        <div class="pt-2.5 space-y-1.5 text-[10px]">
          <div class="flex justify-between gap-2"><span class="text-zinc-500">Penerima</span><span class="font-bold text-right">${escapeHtml(sim.gym.bankHolder)}</span></div>
          <div class="flex justify-between gap-2"><span class="text-zinc-500">Rekening</span><span class="font-mono-num">${escapeHtml(sim.gym.bankName)} ${escapeHtml(sim.gym.bankAccount)}</span></div>
          <div class="flex justify-between gap-2"><span class="text-zinc-500">Pengirim</span><span class="font-semibold">${escapeHtml((sender || 'BUDI SANTOSO').toUpperCase())}</span></div>
        </div>
      </div>
    </div>
  `;
}

// --- ROLE 1: MEMBER ACTIONS ---
function openMemberQrModal() {
  const me = getMe();
  simOpenSheet(`
    <div class="p-5 text-center space-y-4">
      <div class="flex items-center justify-between text-left">
        <div>
          <p class="text-[11px] text-muted">Kartu Check-in</p>
          <h4 class="text-base font-bold text-chalk mt-0.5">${escapeHtml(sim.gym.name)}</h4>
        </div>
        <button onclick="simCloseSheet()" class="p-1.5 rounded-full bg-white/[0.06] text-muted hover:text-chalk">${sIcon('x', 'w-4 h-4')}</button>
      </div>
      <div class="w-44 h-44 mx-auto bg-white p-3.5 rounded-2xl shadow-inner">${makeQrSvg(me.code)}</div>
      <div class="space-y-0.5">
        <p class="text-sm font-semibold text-chalk">${escapeHtml(me.name)}</p>
        <p class="font-mono-num text-[11px] sim-text font-medium">${escapeHtml(me.planName)} · ${me.credits === null ? 'Unlimited (1x/hr)' : me.credits + ' Sesi'}</p>
        <p class="text-[11px] text-muted">${me.startsAt ? 'Aktif s/d ' + fmtDateId(me.endsAt) : 'Aktif sejak latihan pertama'}</p>
      </div>
    </div>
  `);
}

function simToggleBook(clsId) {
  const cls = sim.classes.find(c => c.id === clsId);
  const me = getMe();
  if (!cls || !me) return;
  if (cls.bookedMemberIds.includes(me.id)) {
    cls.bookedMemberIds = cls.bookedMemberIds.filter(id => id !== me.id);
    cls.attendedMemberIds = cls.attendedMemberIds.filter(id => id !== me.id);
    saveSimState();
    renderAllSim();
    simToast('Booking dibatalkan.', 'info');
    return;
  }
  if (cls.bookedMemberIds.length >= cls.capacity) return simToast('Kuota kelas penuh.', 'error');
  if (me.credits !== null && me.credits <= 0) return simToast('Sisa sesi habis. Pilih paket dulu.', 'error');
  if (me.maxPerDay === 1) {
    const sameDay = sim.classes.some(c => c.dayIndex === cls.dayIndex && c.bookedMemberIds.includes(me.id));
    if (sameDay) return simToast(`Paket Unlimited maks 1x sesi/hari (${DAYS_FULL[cls.dayIndex]}).`, 'error');
  }
  cls.bookedMemberIds.push(me.id);
  saveSimState();
  renderAllSim();
  simToast(`Terdaftar: ${cls.title} (${DAYS_SHORT[cls.dayIndex]} ${cls.startTime})`, 'success');
}

function openSimCheckout(planId) {
  simDraftProof = { type: null, url: null };
  renderSimCheckout(planId);
}

function renderSimCheckout(planId) {
  const plan = sim.plans.find(p => p.id === planId);
  if (!plan) return;
  const me = getMe();
  simOpenSheet(`
    <div class="p-4 space-y-3 text-xs">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-[11px] text-muted">Pembayaran Paket</p>
          <h4 class="text-base font-bold text-chalk mt-0.5">${escapeHtml(plan.name)} · <span class="font-mono-num">${fmtRp(plan.price)}</span></h4>
        </div>
        <button onclick="simCloseSheet()" class="p-1.5 rounded-full bg-white/[0.06] text-muted">${sIcon('x', 'w-4 h-4')}</button>
      </div>
      <div class="bg-white text-zinc-900 rounded-2xl p-3.5 text-center">
        <div class="flex items-center justify-between pb-2 border-b border-zinc-200 text-[10px] font-bold">
          <span class="px-1.5 py-0.5 bg-zinc-900 text-white rounded">QRIS</span>
          <span class="text-zinc-500 truncate max-w-[190px]">${escapeHtml(sim.gym.bankHolder)}</span>
        </div>
        <div class="w-28 h-28 mx-auto my-2.5">${makeQrSvg('QRIS-' + sim.gym.name + '-' + plan.price)}</div>
        <p class="text-[10px] text-zinc-500">Scan via m-BCA, GoPay, OVO, atau Dana</p>
      </div>
      <div class="p-3 rounded-xl bg-white/[0.04] border border-hairline flex items-center justify-between gap-2">
        <div class="min-w-0">
          <p class="text-[10px] text-muted truncate">Transfer ${escapeHtml(sim.gym.bankName)} a.n. ${escapeHtml(sim.gym.bankHolder)}</p>
          <p class="font-mono-num text-sm font-semibold text-chalk mt-0.5">${escapeHtml(sim.gym.bankAccount)}</p>
        </div>
        <button onclick="copyToClipboard('${escapeAttr(sim.gym.bankAccount.replace(/\s/g, ''))}', 'Rekening disalin')" class="px-2.5 py-1.5 rounded-lg bg-white/10 text-chalk text-[11px] font-medium flex items-center gap-1 shrink-0">
          ${sIcon('copy', 'w-3 h-3')} Salin
        </button>
      </div>
      ${simDraftProof.type === 'upload' && simDraftProof.url ? `
        <div class="relative rounded-xl overflow-hidden border border-hairline">
          <img src="${simDraftProof.url}" class="w-full max-h-32 object-cover" />
          <button onclick="simDraftProof={type:null,url:null};renderSimCheckout('${plan.id}')" class="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/75 text-white">${sIcon('x', 'w-3 h-3')}</button>
        </div>
      ` : simDraftProof.type === 'mbca' ? `
        <div class="relative">
          ${renderMbcaCard(plan.price, me.name)}
          <button onclick="simDraftProof={type:null,url:null};renderSimCheckout('${plan.id}')" class="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/75 text-white">${sIcon('x', 'w-3 h-3')}</button>
        </div>
      ` : `
        <div class="grid grid-cols-2 gap-2">
          <label class="cursor-pointer p-3 rounded-xl bg-white/[0.03] border border-dashed border-white/15 flex flex-col items-center gap-1.5 text-center hover:bg-white/[0.05] transition">
            <span class="sim-text">${sIcon('upload', 'w-4 h-4')}</span>
            <span class="text-[11px] font-medium text-chalk">Upload Bukti</span>
            <input type="file" accept="image/*" class="hidden" onchange="simHandleProofFile(event, '${plan.id}')" />
          </label>
          <button type="button" onclick="simDraftProof={type:'mbca',url:null};renderSimCheckout('${plan.id}')"
            class="p-3 rounded-xl bg-white/[0.03] border border-hairline flex flex-col items-center gap-1.5 text-center hover:bg-white/[0.05] transition">
            <span class="text-emerald-400">${sIcon('image', 'w-4 h-4')}</span>
            <span class="text-[11px] font-medium text-chalk">Contoh m-BCA</span>
          </button>
        </div>
      `}
      <p class="text-[10px] text-subtle">Pembayaran tidak dapat dikembalikan. Masa aktif dihitung sejak latihan pertama.</p>
      <button onclick="simSubmitProof('${plan.id}')" class="w-full py-3 rounded-xl ${simDraftProof.type ? 'sim-bg sim-on-accent' : 'bg-white/[0.06] text-zinc-500'} text-xs font-semibold transition">
        Kirim Bukti Pembayaran
      </button>
    </div>
  `);
}

function simHandleProofFile(e, planId) {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = ev => { simDraftProof = { type: 'upload', url: ev.target.result }; renderSimCheckout(planId); };
  r.readAsDataURL(f);
}

function simSubmitProof(planId) {
  if (!simDraftProof.type) return simToast('Pilih atau upload bukti transfer dulu.', 'error');
  const plan = sim.plans.find(p => p.id === planId);
  const me = getMe();
  const invNum = String(42 + sim.transactions.length).padStart(3, '0');
  sim.transactions.unshift({
    id: 'tx_' + Date.now(),
    invoice: `INV-2612-${invNum}`,
    month: '2026-12',
    memberId: me.id,
    memberName: me.name,
    planId: plan.id,
    planName: plan.name,
    amount: plan.price,
    method: 'Transfer BCA',
    date: `06 Des 2026, ${nowTimeStr()}`,
    status: 'Menunggu',
    validatedBy: null,
    proofType: simDraftProof.type,
    proofUrl: simDraftProof.url
  });
  saveSimState();
  simCloseSheet();
  renderAllSim();
  simToast('Bukti terkirim. Cek tab Admin -> Member untuk validasi.', 'success');
}

// --- ROLE 2: ADMIN GYM ACTIONS ---
function openSimQrScanner() {
  simOpenSheet(`
    <div class="p-4 space-y-3.5 text-xs">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-[11px] text-muted">Absensi Meja Depan</p>
          <h4 class="text-base font-bold text-chalk mt-0.5">Scan QR Check-in</h4>
        </div>
        <button onclick="simCloseSheet()" class="p-1.5 rounded-full bg-white/[0.06] text-muted">${sIcon('x', 'w-4 h-4')}</button>
      </div>
      <div class="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black border border-hairline flex items-center justify-center">
        <video id="sim-qr-video" autoplay playsinline muted class="w-full h-full object-cover"></video>
        <div id="sim-qr-fallback" class="hidden absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-obsidian">
          <span class="text-muted mb-1.5">${sIcon('camera', 'w-7 h-7')}</span>
          <p class="text-xs font-medium text-chalk">Kamera tidak aktif</p>
          <p class="text-[11px] text-muted mt-0.5">Gunakan tombol di bawah untuk mencoba check-in QR.</p>
        </div>
        <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div class="w-40 h-40 border-2 sim-border rounded-2xl relative shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]">
            <div class="absolute left-2 right-2 h-0.5 sim-bg animate-scan-line"></div>
          </div>
        </div>
      </div>
      <button onclick="simCheckInBudi()" class="w-full py-3 rounded-xl sim-bg sim-on-accent text-xs font-semibold flex items-center justify-center gap-1.5">
        ${sIcon('scan', 'w-4 h-4')} Simulasi Scan QR · Budi Santoso
      </button>
    </div>
  `);
  const v = document.getElementById('sim-qr-video');
  const fb = document.getElementById('sim-qr-fallback');
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then(s => { simCameraStream = s; if (v) v.srcObject = s; })
      .catch(() => { if (fb) fb.classList.remove('hidden'); });
  } else if (fb) fb.classList.remove('hidden');
}

function simCheckInBudi() {
  simCloseSheet();
  const me = getMe();
  const todayIdx = getTodayIdx();
  let cls = sim.classes.find(c => c.dayIndex === todayIdx && c.bookedMemberIds.includes(me.id)) || sim.classes.find(c => c.dayIndex === todayIdx);
  if (!cls) return;
  if (!cls.bookedMemberIds.includes(me.id)) cls.bookedMemberIds.push(me.id);
  if (cls.attendedMemberIds.includes(me.id)) return simToast('Budi sudah check-in hari ini.', 'info');
  cls.attendedMemberIds.push(me.id);
  if (me.credits !== null && me.credits > 0) me.credits -= 1;
  let extra = '';
  if (!me.startsAt) {
    me.startsAt = getOffsetDate(0);
    me.endsAt = getOffsetDate(30);
    extra = ' Masa aktif 30 hari dimulai.';
  }
  addAuditLog(`Check-in QR ${me.name} · ${cls.title}`);
  saveSimState();
  renderAllSim();
  simToast(`Hadir: ${me.name} (${cls.title}).${extra}`, 'success');
}

function simApproveTx(txId) {
  const tx = sim.transactions.find(t => t.id === txId);
  if (!tx || tx.status !== 'Menunggu') return;
  tx.status = 'Lunas';
  tx.validatedBy = 'Admin Gym';

  const plan = sim.plans.find(p => p.id === tx.planId);
  const mem = sim.members.find(m => m.id === tx.memberId);
  if (mem && plan) {
    mem.status = 'active';
    mem.planName = plan.name;
    mem.credits = plan.credits;
    mem.maxPerDay = plan.maxPerDay;
    mem.startsAt = null;
    mem.endsAt = null;
  }
  addAuditLog(`Menyetujui pembayaran ${tx.memberName} (${tx.planName} · ${fmtRp(tx.amount)})`);
  saveSimState();
  simCloseSheet();
  renderAllSim();
  simToast(`Pembayaran disetujui. Omzet Owner bertambah ${fmtRp(tx.amount)}.`, 'success');
}

function simRejectTx(txId) {
  const tx = sim.transactions.find(t => t.id === txId);
  if (!tx) return;
  tx.status = 'Ditolak';
  tx.validatedBy = 'Admin Gym';
  addAuditLog(`Menolak bukti pembayaran ${tx.memberName} (${tx.invoice})`);
  saveSimState();
  simCloseSheet();
  renderAllSim();
  simToast('Pembayaran ditolak.', 'info');
}

function openTxDetailSheet(txId, showAdminActions = false) {
  const tx = sim.transactions.find(t => t.id === txId);
  if (!tx) return;
  simOpenSheet(`
    <div class="p-4 space-y-3.5 text-xs">
      <div class="flex items-center justify-between">
        <div>
          <p class="font-mono-num text-[10px] text-muted">${escapeHtml(tx.invoice)}</p>
          <h4 class="text-base font-bold text-chalk mt-0.5">${escapeHtml(tx.memberName)}</h4>
        </div>
        <button onclick="simCloseSheet()" class="p-1.5 rounded-full bg-white/[0.06] text-muted">${sIcon('x', 'w-4 h-4')}</button>
      </div>
      ${tx.proofType === 'upload' && tx.proofUrl
        ? `<img src="${tx.proofUrl}" class="w-full rounded-xl max-h-60 object-contain bg-black" />`
        : renderMbcaCard(tx.amount, tx.memberName, tx.date)}
      <div class="p-3 rounded-xl bg-white/[0.04] border border-hairline flex items-center justify-between text-[11px]">
        <span class="text-muted">Status: <span class="text-chalk font-semibold">${escapeHtml(tx.status)}</span></span>
        <span class="text-muted">${tx.validatedBy ? 'Oleh ' + escapeHtml(tx.validatedBy) : 'Menunggu validasi'}</span>
      </div>
      ${showAdminActions && tx.status === 'Menunggu' ? `
        <div class="grid grid-cols-2 gap-2">
          <button onclick="simRejectTx('${tx.id}')" class="py-2.5 rounded-xl bg-rose-500/15 text-rose-300 font-semibold">Tolak</button>
          <button onclick="simApproveTx('${tx.id}')" class="py-2.5 rounded-xl bg-emerald-500 text-obsidian font-semibold">Setujui &amp; Lunas</button>
        </div>
      ` : ''}
    </div>
  `);
}

function openSimClassForm(clsId = null) {
  const ex = clsId ? sim.classes.find(c => c.id === clsId) : null;
  simOpenSheet(`
    <div class="p-4 text-xs">
      <div class="flex items-center justify-between mb-3">
        <h4 class="text-base font-bold text-chalk">${ex ? 'Ubah Kelas' : 'Tambah Kelas'}</h4>
        <button onclick="simCloseSheet()" class="p-1.5 rounded-full bg-white/[0.06] text-muted">${sIcon('x', 'w-4 h-4')}</button>
      </div>
      <form onsubmit="saveSimClass(event, '${ex ? ex.id : ''}')" class="space-y-2.5">
        <input id="sc-title" required value="${ex ? escapeAttr(ex.title) : ''}" placeholder="Nama kelas (cth: Boxing, Muaythai)" class="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        <div class="grid grid-cols-3 gap-2">
          <select id="sc-day" class="px-2 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk">
            ${DAYS_SHORT.map((d, i) => `<option value="${i}" ${(ex ? ex.dayIndex : sim.adminSchedDay) === i ? 'selected' : ''}>${d}</option>`).join('')}
          </select>
          <input id="sc-start" type="time" required value="${ex ? ex.startTime : '17:30'}" class="px-2 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
          <input id="sc-end" type="time" required value="${ex ? ex.endTime : '19:00'}" class="px-2 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select id="sc-cat" class="px-2.5 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk">
            ${['Boxing','Muaythai','Kickboxing','Conditioning','Sparring','Grappling'].map(ct => `<option value="${ct}" ${ex && ex.category === ct ? 'selected' : ''}>${ct}</option>`).join('')}
          </select>
          <input id="sc-coach" required value="${ex ? escapeAttr(ex.coach) : 'Coach Reza'}" class="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        </div>
        <button type="submit" class="w-full py-3 rounded-xl sim-bg sim-on-accent font-semibold">Simpan Kelas</button>
      </form>
    </div>
  `);
}

function saveSimClass(e, id) {
  e.preventDefault();
  const data = {
    title: document.getElementById('sc-title').value.trim(),
    dayIndex: parseInt(document.getElementById('sc-day').value, 10),
    startTime: document.getElementById('sc-start').value,
    endTime: document.getElementById('sc-end').value,
    category: document.getElementById('sc-cat').value,
    coach: document.getElementById('sc-coach').value.trim(),
    capacity: 14
  };
  if (id) {
    const c = sim.classes.find(x => x.id === id);
    if (c) Object.assign(c, data);
    addAuditLog(`Mengubah jadwal ${data.title} (${DAYS_SHORT[data.dayIndex]})`);
  } else {
    sim.classes.push({ id: 'c_' + Date.now(), ...data, bookedMemberIds: [], attendedMemberIds: [] });
    addAuditLog(`Menambah kelas ${data.title} (${DAYS_SHORT[data.dayIndex]} ${data.startTime})`);
  }
  sim.adminSchedDay = data.dayIndex;
  saveSimState();
  simCloseSheet();
  renderAllSim();
  simToast('Jadwal tersimpan.', 'success');
}

function deleteSimClass(id) {
  const c = sim.classes.find(x => x.id === id);
  sim.classes = sim.classes.filter(x => x.id !== id);
  if (c) addAuditLog(`Menghapus kelas ${c.title} (${DAYS_SHORT[c.dayIndex]})`);
  saveSimState();
  renderAllSim();
  simToast('Kelas dihapus.', 'info');
}

function openSimPlanForm(planId = null) {
  const ex = planId ? sim.plans.find(p => p.id === planId) : null;
  const isU = ex ? ex.credits === null : false;
  simOpenSheet(`
    <div class="p-4 text-xs">
      <div class="flex items-center justify-between mb-3">
        <h4 class="text-base font-bold text-chalk">${ex ? 'Ubah Paket' : 'Tambah Paket'}</h4>
        <button onclick="simCloseSheet()" class="p-1.5 rounded-full bg-white/[0.06] text-muted">${sIcon('x', 'w-4 h-4')}</button>
      </div>
      <form onsubmit="saveSimPlan(event, '${ex ? ex.id : ''}')" class="space-y-2.5">
        <input id="sp-name" required value="${ex ? escapeAttr(ex.name) : ''}" placeholder="Nama Paket" class="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        <div class="grid grid-cols-2 gap-2">
          <input id="sp-norm" type="number" required value="${ex ? ex.normalPrice : 400000}" placeholder="Harga Normal" class="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
          <input id="sp-price" type="number" required value="${ex ? ex.price : 335000}" placeholder="Harga Jual" class="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        </div>
        <label class="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-hairline">
          <span>Unlimited (maks 1x/hari)</span>
          <input id="sp-unlim" type="checkbox" ${isU ? 'checked' : ''} />
        </label>
        <input id="sp-cred" type="number" value="${ex && ex.credits ? ex.credits : 4}" placeholder="Jumlah Sesi" class="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        <button type="submit" class="w-full py-3 rounded-xl sim-bg sim-on-accent font-semibold">Simpan Paket</button>
      </form>
    </div>
  `);
}

function saveSimPlan(e, id) {
  e.preventDefault();
  const unlim = document.getElementById('sp-unlim').checked;
  const data = {
    name: document.getElementById('sp-name').value.trim(),
    normalPrice: parseInt(document.getElementById('sp-norm').value, 10) || 0,
    price: parseInt(document.getElementById('sp-price').value, 10) || 0,
    credits: unlim ? null : (parseInt(document.getElementById('sp-cred').value, 10) || 1),
    maxPerDay: unlim ? 1 : null,
    active: true
  };
  if (id) {
    const p = sim.plans.find(x => x.id === id);
    if (p) Object.assign(p, data);
    addAuditLog(`Mengubah paket ${data.name} (${fmtRp(data.price)})`);
  } else {
    sim.plans.push({ id: 'p_' + Date.now(), ...data });
    addAuditLog(`Menambah paket ${data.name} (${fmtRp(data.price)})`);
  }
  saveSimState();
  simCloseSheet();
  renderAllSim();
  simToast('Paket diperbarui.', 'success');
}

function deleteSimPlan(id) {
  const p = sim.plans.find(x => x.id === id);
  sim.plans = sim.plans.filter(x => x.id !== id);
  if (p) addAuditLog(`Menghapus paket ${p.name}`);
  saveSimState();
  renderAllSim();
  simToast('Paket dihapus.', 'info');
}

function saveSimBranding(e) {
  e.preventDefault();
  const nm = document.getElementById('sb-name').value.trim() || 'Arena Tinju';
  sim.gym.name = nm;
  sim.gym.bankHolder = nm.toUpperCase();
  sim.gym.monogram = nm.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const colorEl = document.getElementById('sb-color');
  if (colorEl && colorEl.value) sim.gym.color = colorEl.value;
  addAuditLog(`Memperbarui branding menjadi ${nm}`);
  saveSimState();
  renderAllSim();
  simToast('Tampilan brand diperbarui.', 'success');
}

// --- ROLE 3: OWNER EXPORT CSV ---
function exportOwnerCsv() {
  const rows = sim.transactions.filter(t => t.month === sim.ownerMonth);
  const header = ['Invoice', 'Tanggal', 'Member', 'Paket', 'Metode', 'Nominal (Rp)', 'Status', 'Divalidasi Oleh'];
  const csvLines = [
    header.join(','),
    ...rows.map(r => [r.invoice, `"${r.date}"`, `"${r.memberName}"`, `"${r.planName}"`, r.method, r.amount, r.status, r.validatedBy || '-'].join(','))
  ];
  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `laporan-transaksi-${sim.gym.name.toLowerCase().replace(/\s+/g, '-')}-${sim.ownerMonth}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  simToast(`CSV ${sim.ownerMonth} diunduh.`, 'success');
}

// --- RENDERERS: ROLE 1 (MEMBER) ---
function renderSimMemberScreen() {
  const me = getMe();
  if (sim.memberTab === 'beranda') {
    const primaryMeta = sim.gym.ig || sim.gym.address || '';
    const hoursMeta = sim.gym.hours || '';
    const todayClasses = sim.classes
      .filter(c => c.dayIndex === getTodayIdx())
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    const nextCls = todayClasses[0] || sim.classes[0];
    const nextBooked = nextCls && nextCls.bookedMemberIds.includes(me.id);

    return `
      <!-- Branded Studio Hero -->
      <div class="relative h-44 w-full overflow-hidden">
        <img src="${escapeAttr(sim.gym.hero)}" onerror="this.src='https://placehold.co/600x320/18181B/52525B?text=SASANA'" class="w-full h-full object-cover editorial-photo" />
        <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/20"></div>
        <div class="absolute bottom-3.5 left-4 right-4 flex items-end gap-3">
          ${renderGymAvatar()}
          <div class="min-w-0 pb-0.5">
            <h3 class="text-lg font-bold tracking-tight text-chalk leading-tight truncate">${escapeHtml(sim.gym.name)}</h3>
            ${primaryMeta ? `<p class="text-[11px] text-zinc-300/90 mt-0.5 truncate">${escapeHtml(primaryMeta)}</p>` : ''}
            ${hoursMeta ? `<p class="text-[10px] text-zinc-400 mt-0.5 truncate">${escapeHtml(hoursMeta)}</p>` : ''}
          </div>
        </div>
      </div>

      <div class="px-4 pt-3 pb-4 space-y-5">
        <!-- Digital Membership Pass -->
        <div class="sim-pass-card rounded-2xl border border-white/[0.09] p-4 space-y-3.5 shadow-lg">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="text-[11px] text-muted">Kartu Member</p>
              <p class="text-sm font-semibold text-chalk mt-0.5">${escapeHtml(me.name)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-full sim-soft sim-text text-[10px] font-semibold">${escapeHtml(me.planName)}</span>
          </div>

          <div class="flex items-end justify-between pt-2.5 border-t border-white/[0.07]">
            <div>
              <p class="text-[10px] text-muted">Sisa sesi</p>
              <p class="font-mono-num text-2xl font-bold text-chalk leading-none mt-1">
                ${me.credits === null ? 'Unlimited' : `${me.credits} <span class="text-xs font-sans font-normal text-muted">sesi</span>`}
              </p>
            </div>
            <div class="text-right">
              <p class="text-[10px] text-muted">Masa aktif</p>
              <p class="text-[11px] font-medium text-zinc-200 mt-1">${me.startsAt ? 's/d ' + fmtDateId(me.endsAt) : 'Mulai saat check-in pertama'}</p>
            </div>
          </div>

          <button onclick="openMemberQrModal()" class="w-full py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.11] border border-white/[0.08] text-xs font-medium text-chalk flex items-center justify-center gap-2 transition">
            ${sIcon('qr', 'w-4 h-4 sim-text')}
            <span>Tampilkan Kartu QR</span>
          </button>
        </div>

        <!-- Next Class Today -->
        ${nextCls ? `
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <h4 class="text-[13px] font-semibold text-chalk">Kelas hari ini</h4>
              <button onclick="simSwitchMemTab('jadwal')" class="text-[11px] font-medium sim-text flex items-center gap-0.5">
                Semua jadwal ${sIcon('chevronRight', 'w-3 h-3')}
              </button>
            </div>
            <div class="p-3.5 rounded-2xl bg-surface border border-hairline flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="px-2.5 py-2 rounded-xl bg-white/[0.04] text-center shrink-0">
                  <p class="font-mono-num text-xs font-semibold text-chalk leading-none">${nextCls.startTime}</p>
                  <p class="text-[9px] text-muted mt-1">${escapeHtml(nextCls.duration || '90 mnt')}</p>
                </div>
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-chalk truncate">${escapeHtml(nextCls.title)}</p>
                  <p class="text-[11px] text-muted truncate mt-0.5">${escapeHtml(nextCls.coach)} · ${nextCls.capacity - nextCls.bookedMemberIds.length} slot tersisa</p>
                </div>
              </div>
              <button onclick="simToggleBook('${nextCls.id}')"
                class="px-3.5 py-2 rounded-xl text-[11px] font-semibold shrink-0 transition ${nextBooked ? 'bg-white/[0.07] text-zinc-300' : 'sim-bg sim-on-accent'}">
                ${nextBooked ? 'Terdaftar' : 'Book'}
              </button>
            </div>
          </div>
        ` : ''}

        <!-- Packages -->
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <h4 class="text-[13px] font-semibold text-chalk">Paket latihan</h4>
            <span class="text-[10px] text-muted">QRIS &amp; Transfer</span>
          </div>
          <div class="divide-y divide-white/[0.06] rounded-2xl bg-surface border border-hairline overflow-hidden">
            ${sim.plans.filter(p => p.active !== false).map(p => {
              const d = discPct(p.normalPrice, p.price);
              const sub = p.subtitle || (p.credits === null ? 'Maks 1 sesi/hari · 30 hari' : (p.credits === 1 ? '1x kunjungan' : `${p.credits} sesi · berlaku 30 hari`));
              return `
                <div class="px-3.5 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.02] transition">
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="text-xs font-semibold text-chalk truncate">${escapeHtml(p.name)}</span>
                      ${d > 0 ? `<span class="px-1.5 py-0.5 rounded-md sim-soft sim-text font-mono-num text-[9px] font-semibold">-${d}%</span>` : ''}
                    </div>
                    <p class="text-[10px] text-muted mt-0.5">${sub}</p>
                  </div>
                  <div class="flex items-center gap-2.5 shrink-0">
                    <div class="text-right">
                      <p class="font-mono-num text-xs font-semibold text-chalk">${fmtRp(p.price)}</p>
                      ${d > 0 ? `<p class="font-mono-num text-[10px] text-zinc-500 line-through">${fmtK(p.normalPrice)}</p>` : ''}
                    </div>
                    <button onclick="openSimCheckout('${p.id}')" class="px-3 py-1.5 rounded-lg sim-bg sim-on-accent text-[11px] font-semibold">Pilih</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (sim.memberTab === 'jadwal') {
    const list = sim.classes
      .filter(c => c.dayIndex === sim.selectedDay && (sim.catFilter === 'Semua' || c.category === sim.catFilter))
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    return `
      <div class="sticky top-0 z-10 bg-obsidian/95 backdrop-blur-md border-b border-hairline px-4 pt-3.5 pb-3 space-y-2.5">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold text-chalk">Jadwal Kelas</h3>
          <span class="font-mono-num text-[11px] sim-text font-medium">${me.credits === null ? 'Unlimited' : me.credits + ' sesi'}</span>
        </div>
        <div class="grid grid-cols-6 gap-1">
          ${DAYS_SHORT.map((d, i) => `
            <button onclick="sim.selectedDay=${i};saveSimState();renderAllSim()"
              class="py-1.5 rounded-xl text-[11px] font-semibold transition ${sim.selectedDay === i ? 'sim-bg sim-on-accent' : 'bg-surface text-muted border border-hairline'}">${d}</button>
          `).join('')}
        </div>
        <div class="flex gap-1.5 overflow-x-auto no-scrollbar">
          ${['Semua', 'Muaythai', 'Boxing', 'Kickboxing', 'Conditioning', 'Sparring', 'Grappling'].map(ct => `
            <button onclick="sim.catFilter='${ct}';saveSimState();renderAllSim()"
              class="px-2.5 py-1 rounded-full text-[10px] font-medium shrink-0 transition ${sim.catFilter === ct ? 'bg-chalk text-obsidian' : 'bg-white/[0.05] text-muted'}">${ct}</button>
          `).join('')}
        </div>
      </div>
      <div class="p-4 space-y-2.5">
        ${list.length === 0 ? `<p class="text-xs text-muted text-center py-8">Tidak ada kelas ${escapeHtml(sim.catFilter)} di hari ${DAYS_FULL[sim.selectedDay]}.</p>` : list.map(c => {
          const booked = c.bookedMemberIds.includes(me.id);
          return `
            <div class="p-3.5 rounded-2xl bg-surface border ${booked ? 'sim-border-soft' : 'border-hairline'} flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="px-2.5 py-2 rounded-xl bg-white/[0.04] text-center shrink-0">
                  <p class="font-mono-num text-xs font-semibold text-chalk leading-none">${c.startTime}</p>
                  <p class="font-mono-num text-[9px] text-muted mt-1">${c.endTime}</p>
                </div>
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-chalk truncate">${escapeHtml(c.title)}</p>
                  <p class="text-[11px] text-muted truncate mt-0.5">${escapeHtml(c.coach)} · ${c.bookedMemberIds.length}/${c.capacity} slot</p>
                </div>
              </div>
              <button onclick="simToggleBook('${c.id}')"
                class="px-3.5 py-1.5 rounded-xl text-[11px] font-semibold shrink-0 transition ${booked ? 'bg-rose-500/12 text-rose-300 border border-rose-500/25' : 'sim-bg sim-on-accent'}">
                ${booked ? 'Batal' : 'Book'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // Jadwalku
  const myClasses = sim.classes.filter(c => c.bookedMemberIds.includes(me.id));
  return `
    <div class="p-4 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-chalk">Jadwalku</h3>
        <button onclick="openMemberQrModal()" class="px-3 py-1.5 rounded-xl sim-soft sim-text text-[11px] font-semibold flex items-center gap-1.5">${sIcon('qr', 'w-3.5 h-3.5')} Kartu QR</button>
      </div>
      <div class="space-y-2.5">
        ${myClasses.length === 0 ? `<div class="p-8 rounded-2xl bg-surface border border-hairline text-center"><p class="text-xs text-muted">Belum ada kelas yang dipesan.</p><button onclick="simSwitchMemTab('jadwal')" class="mt-3 px-4 py-2 rounded-xl sim-bg sim-on-accent text-xs font-semibold">Lihat Jadwal</button></div>` : myClasses.map(c => `
          <div class="p-3.5 rounded-2xl bg-surface border border-hairline flex items-center justify-between gap-3">
            <div>
              <p class="font-mono-num text-[11px] sim-text font-medium">${DAYS_FULL[c.dayIndex]} · ${c.startTime}</p>
              <p class="text-xs font-semibold text-chalk mt-0.5">${escapeHtml(c.title)}</p>
              <p class="text-[11px] text-muted mt-0.5">${escapeHtml(c.coach)}</p>
            </div>
            <span class="text-[10px] font-semibold px-2.5 py-1 rounded-full ${c.attendedMemberIds.includes(me.id) ? 'bg-emerald-500/15 text-emerald-400' : 'bg-white/[0.06] text-zinc-300'}">
              ${c.attendedMemberIds.includes(me.id) ? 'Hadir' : 'Terdaftar'}
            </span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// --- RENDERERS: ROLE 2 (ADMIN GYM) ---
function renderSimAdminScreen() {
  const pending = getPendingTxs();
  if (sim.adminTab === 'hari_ini') {
    const today = getTodayIdx();
    const list = sim.classes.filter(c => c.dayIndex === today).sort((a, b) => a.startTime.localeCompare(b.startTime));
    const totalBooked = list.reduce((s, c) => s + c.bookedMemberIds.length, 0);
    const totalAttended = list.reduce((s, c) => s + c.attendedMemberIds.length, 0);

    return `
      <div class="p-4 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[11px] text-muted">Meja Depan · ${DAYS_FULL[today]}</p>
            <h3 class="text-base font-bold text-chalk truncate mt-0.5">${escapeHtml(sim.gym.name)}</h3>
          </div>
          ${pending.length > 0 ? `<button onclick="sim.adminTab='member';sim.adminMemberSub='approvals';saveSimState();renderAllSim()" class="px-2.5 py-1 rounded-full sim-soft sim-text text-[10px] font-semibold shrink-0">${pending.length} perlu validasi</button>` : ''}
        </div>

        <div class="grid grid-cols-3 gap-2">
          <div class="p-3 rounded-2xl bg-surface border border-hairline">
            <p class="text-[10px] text-muted">Booking</p>
            <p class="font-mono-num text-lg font-bold text-chalk mt-0.5">${totalBooked}</p>
          </div>
          <div class="p-3 rounded-2xl bg-surface border border-hairline">
            <p class="text-[10px] text-muted">Hadir</p>
            <p class="font-mono-num text-lg font-bold text-emerald-400 mt-0.5">${totalAttended}</p>
          </div>
          <button onclick="sim.adminTab='member';sim.adminMemberSub='approvals';saveSimState();renderAllSim()" class="p-3 rounded-2xl bg-surface border ${pending.length > 0 ? 'sim-border-soft' : 'border-hairline'} text-left">
            <p class="text-[10px] text-muted">Validasi</p>
            <p class="font-mono-num text-lg font-bold ${pending.length > 0 ? 'sim-text' : 'text-chalk'} mt-0.5">${pending.length}</p>
          </button>
        </div>

        <button onclick="openSimQrScanner()" class="w-full py-3 rounded-2xl sim-bg sim-on-accent text-xs font-semibold flex items-center justify-center gap-2 shadow-md">
          ${sIcon('scan', 'w-4 h-4')}
          <span>Scan QR Check-in</span>
        </button>

        <div class="space-y-2.5">
          <p class="text-xs font-semibold text-chalk">Kelas hari ini (${list.length})</p>
          ${list.map(c => {
            const pct = Math.min(100, Math.round((c.bookedMemberIds.length / c.capacity) * 100));
            return `
              <div class="p-3.5 rounded-2xl bg-surface border border-hairline space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <p class="font-mono-num text-[11px] sim-text font-medium">${c.startTime}–${c.endTime}</p>
                    <p class="text-xs font-semibold text-chalk truncate mt-0.5">${escapeHtml(c.title)}</p>
                    <p class="text-[11px] text-muted">${escapeHtml(c.coach)}</p>
                  </div>
                  <div class="text-right font-mono-num shrink-0">
                    <p class="text-xs font-semibold text-chalk">${c.bookedMemberIds.length}/${c.capacity}</p>
                    <p class="text-[10px] text-emerald-400 mt-0.5">${c.attendedMemberIds.length} hadir</p>
                  </div>
                </div>
                <div class="w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
                  <div class="h-full rounded-full sim-bg" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (sim.adminTab === 'jadwal') {
    const list = sim.classes.filter(c => c.dayIndex === sim.adminSchedDay).sort((a, b) => a.startTime.localeCompare(b.startTime));
    return `
      <div class="p-4 space-y-3.5">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold text-chalk">Kelola Jadwal</h3>
          <button onclick="openSimClassForm()" class="px-3 py-1.5 rounded-xl sim-bg sim-on-accent text-[11px] font-semibold flex items-center gap-1">${sIcon('plus', 'w-3.5 h-3.5')} Kelas</button>
        </div>
        <div class="grid grid-cols-6 gap-1">
          ${DAYS_SHORT.map((d, i) => `
            <button onclick="sim.adminSchedDay=${i};saveSimState();renderAllSim()"
              class="py-1.5 rounded-xl text-[11px] font-semibold ${sim.adminSchedDay === i ? 'bg-chalk text-obsidian' : 'bg-surface text-muted border border-hairline'}">${d}</button>
          `).join('')}
        </div>
        <div class="space-y-2">
          ${list.map(c => `
            <div class="p-3 rounded-2xl bg-surface border border-hairline flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="font-mono-num text-[11px] sim-text font-medium">${c.startTime}–${c.endTime} · ${escapeHtml(c.category)}</p>
                <p class="text-xs font-semibold text-chalk truncate mt-0.5">${escapeHtml(c.title)}</p>
                <p class="text-[10px] text-muted">${escapeHtml(c.coach)}</p>
              </div>
              <div class="flex gap-1.5 shrink-0">
                <button onclick="openSimClassForm('${c.id}')" class="p-2 rounded-xl bg-white/[0.05] text-muted hover:text-chalk">${sIcon('edit', 'w-3.5 h-3.5')}</button>
                <button onclick="deleteSimClass('${c.id}')" class="p-2 rounded-xl bg-white/[0.05] text-muted hover:text-rose-400">${sIcon('trash', 'w-3.5 h-3.5')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sim.adminTab === 'paket') {
    return `
      <div class="p-4 space-y-3.5">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold text-chalk">Kelola Paket</h3>
          <button onclick="openSimPlanForm()" class="px-3 py-1.5 rounded-xl sim-bg sim-on-accent text-[11px] font-semibold flex items-center gap-1">${sIcon('plus', 'w-3.5 h-3.5')} Paket</button>
        </div>
        <div class="space-y-2">
          ${sim.plans.map(p => `
            <div class="p-3.5 rounded-2xl bg-surface border border-hairline flex items-center justify-between gap-2">
              <div>
                <p class="text-xs font-semibold text-chalk">${escapeHtml(p.name)}</p>
                <p class="font-mono-num text-xs sim-text font-medium mt-0.5">${fmtRp(p.price)}</p>
              </div>
              <div class="flex gap-1.5">
                <button onclick="openSimPlanForm('${p.id}')" class="p-2 rounded-xl bg-white/[0.05] text-muted hover:text-chalk">${sIcon('edit', 'w-3.5 h-3.5')}</button>
                <button onclick="deleteSimPlan('${p.id}')" class="p-2 rounded-xl bg-white/[0.05] text-muted hover:text-rose-400">${sIcon('trash', 'w-3.5 h-3.5')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sim.adminTab === 'member') {
    const isApp = sim.adminMemberSub === 'approvals';
    return `
      <div class="p-4 space-y-3.5">
        <h3 class="text-base font-bold text-chalk">Member &amp; Validasi</h3>
        <div class="flex bg-surface p-1 rounded-xl border border-hairline text-[11px] font-semibold">
          <button onclick="sim.adminMemberSub='approvals';saveSimState();renderAllSim()" class="flex-1 py-1.5 rounded-lg ${isApp ? 'bg-chalk text-obsidian' : 'text-muted'}">Persetujuan (${pending.length})</button>
          <button onclick="sim.adminMemberSub='list';saveSimState();renderAllSim()" class="flex-1 py-1.5 rounded-lg ${!isApp ? 'bg-chalk text-obsidian' : 'text-muted'}">Member (${sim.members.length})</button>
        </div>
        ${isApp ? (
          pending.length === 0 ? `<p class="text-xs text-muted text-center py-8">Semua bukti pembayaran sudah divalidasi.</p>` : pending.map(tx => `
            <div class="p-3.5 rounded-2xl bg-surface border sim-border-soft space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <p class="text-xs font-semibold text-chalk">${escapeHtml(tx.memberName)}</p>
                  <p class="font-mono-num text-xs sim-text font-semibold mt-0.5">${escapeHtml(tx.planName)} · ${fmtRp(tx.amount)}</p>
                  <p class="text-[10px] text-muted mt-0.5">${escapeHtml(tx.invoice)} · ${escapeHtml(tx.date)}</p>
                </div>
              </div>
              <button onclick="openTxDetailSheet('${tx.id}', true)" class="w-full py-2 rounded-xl bg-white/[0.05] border border-hairline text-[11px] font-medium text-chalk flex items-center justify-center gap-1.5">
                ${sIcon('image', 'w-3.5 h-3.5 sim-text')} Lihat Bukti Transfer
              </button>
              <div class="grid grid-cols-2 gap-2 text-[11px]">
                <button onclick="simRejectTx('${tx.id}')" class="py-2 rounded-xl bg-rose-500/12 text-rose-300 font-semibold">Tolak</button>
                <button onclick="simApproveTx('${tx.id}')" class="py-2 rounded-xl bg-emerald-500 text-obsidian font-semibold">Setujui</button>
              </div>
            </div>
          `).join('')
        ) : sim.members.map(m => `
          <div class="p-3 rounded-2xl bg-surface border border-hairline flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold text-chalk">${escapeHtml(m.name)}</p>
              <p class="text-[11px] text-muted mt-0.5">${escapeHtml(m.planName)} · ${m.credits === null ? 'Unlimited' : m.credits + ' sesi'}</p>
            </div>
            <span class="text-[10px] font-medium px-2.5 py-0.5 rounded-full ${m.status === 'active' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}">${m.status === 'active' ? 'Aktif' : 'Menunggu'}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // Atur
  return `
    <div class="p-4 space-y-3.5 text-xs">
      <h3 class="text-base font-bold text-chalk">Pengaturan Brand</h3>
      <form onsubmit="saveSimBranding(event)" class="p-4 rounded-2xl bg-surface border border-hairline space-y-3.5">
        <div>
          <label class="block text-[11px] text-muted mb-1.5">Nama Sasana / Gym</label>
          <input id="sb-name" value="${escapeAttr(sim.gym.name)}" required class="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-hairline text-chalk" />
        </div>
        <div>
          <label class="block text-[11px] text-muted mb-1.5">Warna Aksen</label>
          <div class="grid grid-cols-4 gap-1.5">
            ${BRAND_PRESETS.map(p => `
              <button type="button" onclick="sim.gym.color='${p.color}';saveSimState();renderAllSim()"
                class="py-2 rounded-xl border flex justify-center ${sim.gym.color.toLowerCase() === p.color.toLowerCase() ? 'border-chalk bg-white/[0.06]' : 'border-hairline'}">
                <span class="w-4 h-4 rounded-full" style="background:${p.color}"></span>
              </button>
            `).join('')}
          </div>
          <div class="mt-2 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-hairline">
            <span class="text-[11px] text-muted">Warna kustom</span>
            <div class="flex items-center gap-2">
              <span class="font-mono-num text-[10px] text-chalk uppercase">${escapeHtml(sim.gym.color)}</span>
              <input id="sb-color" type="color" value="${escapeAttr(sim.gym.color)}" oninput="sim.gym.color=this.value;applySimBranding()" class="w-6 h-5 bg-transparent border-0 cursor-pointer" />
            </div>
          </div>
        </div>
        <button type="submit" class="w-full py-2.5 rounded-xl sim-bg sim-on-accent font-semibold">Simpan Tampilan</button>
      </form>
    </div>
  `;
}

// --- RENDERERS: ROLE 3 (OWNER — BUSINESS OVERVIEW) ---
function getOwnerMetrics() {
  const desLunas = sim.transactions.filter(t => t.month === '2026-12' && t.status === 'Lunas');
  const initialDesSeedSum = 699000 + 850000 + 565000 + 565000;
  const currentDesSum = desLunas.reduce((s, t) => s + t.amount, 0);
  const liveDelta = Math.max(0, currentDesSum - initialDesSeedSum);

  const history = sim.monthlyHistory.map(m => {
    if (m.key === '2026-12') return { ...m, revenue: m.baseRevenue + liveDelta };
    return { ...m, revenue: m.baseRevenue };
  });

  const currentMonthData = history.find(h => h.key === sim.ownerMonth) || history[5];
  const idx = history.findIndex(h => h.key === currentMonthData.key);
  const prevMonthData = idx > 0 ? history[idx - 1] : null;
  const growthPct = prevMonthData ? Math.round(((currentMonthData.revenue - prevMonthData.revenue) / prevMonthData.revenue) * 100) : 12;

  return { history, currentMonthData, growthPct, liveDelta };
}

function renderOwnerComboChart(history) {
  const maxRev = Math.max(...history.map(h => h.revenue), 30000000);
  const maxMem = Math.max(...history.map(h => h.members), 100);
  const W = 320, H = 135, padL = 8, padR = 8, padT = 18, padB = 22;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const step = plotW / history.length;
  const barW = 24;

  const selected = history[sim.ownerSelectedBarIdx] || history[5];

  const bars = history.map((h, i) => {
    const bh = Math.max(10, (h.revenue / maxRev) * plotH);
    const x = padL + i * step + (step - barW) / 2;
    const y = padT + plotH - bh;
    const isSel = i === sim.ownerSelectedBarIdx;
    return `
      <g class="cursor-pointer" onclick="sim.ownerSelectedBarIdx=${i};saveSimState();renderAllSim()">
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="6" fill="${isSel ? sim.gym.color : '#27272A'}" />
        <text x="${x + barW / 2}" y="${H - 6}" text-anchor="middle" fill="${isSel ? '#FAFAFA' : '#71717A'}" font-size="9" font-family="JetBrains Mono">${h.label}</text>
      </g>
    `;
  }).join('');

  const linePts = history.map((h, i) => {
    const cx = padL + i * step + step / 2;
    const cy = padT + plotH - ((h.members / maxMem) * (plotH * 0.85));
    return `${cx},${cy}`;
  }).join(' ');

  const dots = history.map((h, i) => {
    const cx = padL + i * step + step / 2;
    const cy = padT + plotH - ((h.members / maxMem) * (plotH * 0.85));
    const isSel = i === sim.ownerSelectedBarIdx;
    return `<circle cx="${cx}" cy="${cy}" r="${isSel ? 4 : 2.5}" fill="#FAFAFA" stroke="${sim.gym.color}" stroke-width="1.5" />`;
  }).join('');

  return `
    <div class="p-4 rounded-2xl bg-surface border border-hairline space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <p class="text-[11px] text-muted">Tren omzet &amp; member</p>
          <p class="font-mono-num text-sm font-bold text-chalk mt-0.5">${selected.label} 2026 · <span class="sim-text">${fmtJt(selected.revenue)}</span></p>
        </div>
        <span class="font-mono-num text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] text-chalk">${selected.members} member</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto overflow-visible">
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#27272A" stroke-width="1" />
        ${bars}
        <polyline fill="none" stroke="#FAFAFA" stroke-width="1.5" stroke-dasharray="3 2" points="${linePts}" />
        ${dots}
      </svg>
    </div>
  `;
}

function renderOwnerDonutChart(totalRev) {
  const slices = [
    { label: 'Unlimited', pct: 42, color: sim.gym.color },
    { label: 'Paket 12 Sesi', pct: 24, color: '#FAFAFA' },
    { label: 'Paket 8 Sesi', pct: 18, color: '#71717A' },
    { label: 'Paket 4 Sesi', pct: 11, color: '#3F3F46' },
    { label: 'Drop-in', pct: 5, color: '#27272A' }
  ];
  const r = 34, cx = 44, cy = 44, circ = 2 * Math.PI * r;
  let offset = 0;
  const circles = slices.map(s => {
    const dash = (s.pct / 100) * circ;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="11" stroke-dasharray="${dash} ${circ - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" />`;
    offset += dash;
    return el;
  }).join('');

  return `
    <div class="p-4 rounded-2xl bg-surface border border-hairline">
      <p class="text-[11px] text-muted mb-3">Komposisi omzet per paket</p>
      <div class="flex items-center gap-4">
        <svg viewBox="0 0 88 88" class="w-24 h-24 shrink-0">
          ${circles}
          <text x="44" y="42" text-anchor="middle" fill="#A1A1AA" font-size="7" font-family="Plus Jakarta Sans">Total</text>
          <text x="44" y="53" text-anchor="middle" fill="#FAFAFA" font-size="9.5" font-weight="bold" font-family="JetBrains Mono">${(totalRev / 1000000).toFixed(1)}jt</text>
        </svg>
        <div class="flex-1 space-y-1.5 text-[11px]">
          ${slices.map(s => `
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-2 h-2 rounded-full shrink-0" style="background:${s.color}"></span>
                <span class="text-zinc-300 truncate">${s.label}</span>
              </div>
              <span class="font-mono-num font-semibold text-chalk">${s.pct}%</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderSimOwnerScreen() {
  const { history, currentMonthData, growthPct } = getOwnerMetrics();
  const pendingCount = getPendingTxs().length;

  if (sim.ownerTab === 'ringkasan') {
    return `
      <div class="p-4 space-y-3.5">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[11px] text-muted">Ringkasan Bisnis</p>
            <h3 class="text-base font-bold text-chalk truncate mt-0.5">${escapeHtml(sim.gym.name)}</h3>
          </div>
          <select onchange="sim.ownerMonth=this.value;sim.ownerSelectedBarIdx=this.value==='2026-12'?5:(this.value==='2026-11'?4:3);saveSimState();renderAllSim()"
            class="px-2.5 py-1.5 rounded-xl bg-surface border border-hairline font-mono-num text-[11px] font-medium text-chalk shrink-0">
            <option value="2026-12" ${sim.ownerMonth === '2026-12' ? 'selected' : ''}>Des 2026</option>
            <option value="2026-11" ${sim.ownerMonth === '2026-11' ? 'selected' : ''}>Nov 2026</option>
            <option value="2026-10" ${sim.ownerMonth === '2026-10' ? 'selected' : ''}>Okt 2026</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="p-3.5 rounded-2xl bg-surface border border-hairline">
            <p class="text-[10px] text-muted">Omzet bulan ini</p>
            <p class="font-mono-num text-base font-bold text-chalk mt-1">${fmtJt(currentMonthData.revenue)}</p>
            <p class="font-mono-num text-[10px] text-emerald-400 font-medium mt-0.5">+${growthPct}% vs bln lalu</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-surface border border-hairline">
            <p class="text-[10px] text-muted">Member aktif</p>
            <p class="font-mono-num text-base font-bold text-chalk mt-1">${currentMonthData.members} <span class="text-[10px] font-sans text-muted font-normal">orang</span></p>
            <p class="font-mono-num text-[10px] sim-text font-medium mt-0.5">Retensi ${currentMonthData.retention}%</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-surface border border-hairline">
            <p class="text-[10px] text-muted">Okupansi kelas</p>
            <p class="font-mono-num text-base font-bold text-chalk mt-1">${currentMonthData.occupancy}%</p>
            <p class="text-[10px] text-muted mt-0.5">Rata-rata 6 hari</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-surface border ${pendingCount > 0 ? 'sim-border-soft' : 'border-hairline'}">
            <p class="text-[10px] text-muted">Menunggu validasi</p>
            <p class="font-mono-num text-base font-bold ${pendingCount > 0 ? 'sim-text' : 'text-chalk'} mt-1">${pendingCount} <span class="text-[10px] font-sans text-muted font-normal">transaksi</span></p>
            <p class="text-[10px] text-muted mt-0.5">Antrean Admin</p>
          </div>
        </div>

        ${renderOwnerComboChart(history)}
        ${renderOwnerDonutChart(currentMonthData.revenue)}
      </div>
    `;
  }

  if (sim.ownerTab === 'transaksi') {
    const monthTxs = sim.transactions.filter(t => t.month === sim.ownerMonth);
    const filtered = monthTxs.filter(t => {
      const matchStatus = sim.ownerTxFilter === 'Semua' || t.status === sim.ownerTxFilter;
      const q = (sim.ownerTxSearch || '').toLowerCase();
      const matchSearch = !q || t.memberName.toLowerCase().includes(q) || t.invoice.toLowerCase().includes(q) || t.planName.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
    const lunasTxs = monthTxs.filter(t => t.status === 'Lunas');
    const totalLunas = lunasTxs.reduce((s, t) => s + t.amount, 0);
    const aov = lunasTxs.length ? Math.round(totalLunas / lunasTxs.length) : 0;

    return `
      <div class="p-4 space-y-3.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-base font-bold text-chalk">Transaksi</h3>
          <button onclick="exportOwnerCsv()" class="px-3 py-1.5 rounded-xl sim-bg sim-on-accent text-[11px] font-semibold flex items-center gap-1.5">
            ${sIcon('download', 'w-3.5 h-3.5')} Export CSV
          </button>
        </div>

        <div class="grid grid-cols-3 gap-1.5 p-3 rounded-2xl bg-surface border border-hairline text-center">
          <div>
            <p class="text-[10px] text-muted">Lunas</p>
            <p class="font-mono-num text-xs font-bold sim-text mt-0.5">${fmtK(totalLunas)}</p>
          </div>
          <div class="border-x border-hairline">
            <p class="text-[10px] text-muted">Jumlah</p>
            <p class="font-mono-num text-xs font-bold text-chalk mt-0.5">${lunasTxs.length}</p>
          </div>
          <div>
            <p class="text-[10px] text-muted">Rata-rata</p>
            <p class="font-mono-num text-xs font-bold text-chalk mt-0.5">${fmtK(aov)}</p>
          </div>
        </div>

        <input value="${escapeAttr(sim.ownerTxSearch)}" oninput="sim.ownerTxSearch=this.value;renderAllSim()" placeholder="Cari invoice atau nama member..."
          class="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-hairline text-xs text-chalk placeholder-zinc-600 focus:outline-none focus:border-white/25" />

        <div class="flex gap-1.5 overflow-x-auto no-scrollbar">
          ${['Semua', 'Lunas', 'Menunggu', 'Ditolak'].map(st => `
            <button onclick="sim.ownerTxFilter='${st}';saveSimState();renderAllSim()"
              class="px-3 py-1 rounded-full text-[10px] font-medium shrink-0 ${sim.ownerTxFilter === st ? 'bg-chalk text-obsidian' : 'bg-surface text-muted border border-hairline'}">${st}</button>
          `).join('')}
        </div>

        <div class="space-y-2">
          ${filtered.length === 0 ? `<p class="text-xs text-muted text-center py-6">Tidak ada transaksi ditemukan.</p>` : filtered.map(tx => {
            const badgeCls = tx.status === 'Lunas' ? 'bg-emerald-500/15 text-emerald-400' : (tx.status === 'Menunggu' ? 'bg-amber-500/15 text-amber-400' : 'bg-rose-500/15 text-rose-400');
            return `
              <div onclick="openTxDetailSheet('${tx.id}', false)" class="cursor-pointer p-3.5 rounded-2xl bg-surface hover:bg-white/[0.03] border border-hairline space-y-1.5 transition">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-num text-[10px] text-muted">${escapeHtml(tx.invoice)}</span>
                  <span class="text-[10px] font-medium px-2 py-0.5 rounded-full ${badgeCls}">${escapeHtml(tx.status)}</span>
                </div>
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <p class="text-xs font-semibold text-chalk">${escapeHtml(tx.memberName)}</p>
                    <p class="text-[11px] text-muted">${escapeHtml(tx.planName)} · ${escapeHtml(tx.method)}</p>
                  </div>
                  <p class="font-mono-num text-xs font-semibold text-chalk">${fmtRp(tx.amount)}</p>
                </div>
                <div class="flex items-center justify-between text-[10px] text-subtle pt-1.5 border-t border-hairline">
                  <span>${escapeHtml(tx.date)}</span>
                  <span>${tx.validatedBy ? 'Oleh ' + escapeHtml(tx.validatedBy) : 'Menunggu validasi'}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // Analitik Tab
  const occDays = [
    { d: 'Sen', pct: 78 }, { d: 'Sel', pct: 72 }, { d: 'Rab', pct: 86 },
    { d: 'Kam', pct: 81 }, { d: 'Jum', pct: 88 }, { d: 'Sab', pct: 94 }
  ];
  const peakHours = [
    { slot: '16:00 – 17:30', pct: 68 },
    { slot: '17:30 – 19:00', pct: 95 },
    { slot: '19:00 – 20:30', pct: 92 },
    { slot: '20:30 – 22:00', pct: 64 },
    { slot: 'Pagi Sabtu', pct: 85 }
  ];
  const expiringSoon = sim.members.filter(m => m.endsAt && m.status === 'active');

  return `
    <div class="p-4 space-y-3.5">
      <h3 class="text-base font-bold text-chalk">Analitik &amp; Aktivitas</h3>

      <div class="p-4 rounded-2xl bg-surface border border-hairline">
        <p class="text-[11px] text-muted mb-3">Okupansi kelas per hari</p>
        <div class="grid grid-cols-6 gap-2 items-end h-24">
          ${occDays.map(o => `
            <div class="flex flex-col items-center gap-1 h-full justify-end">
              <span class="font-mono-num text-[9px] text-chalk font-semibold">${o.pct}%</span>
              <div class="w-full rounded-md bg-white/[0.05] overflow-hidden flex items-end" style="height:64px">
                <div class="w-full ${o.pct >= 85 ? 'sim-bg' : 'bg-zinc-600'} rounded-md" style="height:${o.pct}%"></div>
              </div>
              <span class="font-mono-num text-[9px] text-muted">${o.d}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-surface border border-hairline space-y-2.5">
        <p class="text-[11px] text-muted">Jam paling ramai</p>
        ${peakHours.map(p => `
          <div class="space-y-1">
            <div class="flex justify-between text-[11px]">
              <span class="text-zinc-300">${p.slot}</span>
              <span class="font-mono-num font-semibold ${p.pct >= 90 ? 'sim-text' : 'text-chalk'}">${p.pct}%</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <div class="h-full rounded-full ${p.pct >= 90 ? 'sim-bg' : 'bg-zinc-500'}" style="width:${p.pct}%"></div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="p-4 rounded-2xl bg-surface border border-hairline space-y-2">
        <div class="flex items-center justify-between">
          <p class="text-[11px] text-muted">Akan berakhir (&le; 7 hari)</p>
          <span class="font-mono-num text-[10px] text-emerald-400 font-semibold">Renewal 89%</span>
        </div>
        ${expiringSoon.map(m => `
          <div class="flex items-center justify-between gap-2 py-2 border-t border-hairline text-[11px]">
            <div>
              <p class="font-semibold text-chalk">${escapeHtml(m.name)}</p>
              <p class="text-[10px] text-muted">${escapeHtml(m.planName)} · Exp ${fmtDateId(m.endsAt)}</p>
            </div>
            <a href="https://wa.me/${m.phone}?text=${encodeURIComponent(`Halo ${m.name}, paket ${m.planName} Anda di ${sim.gym.name} akan berakhir pada ${fmtDateId(m.endsAt)}. Yuk perpanjang di aplikasi!`)}" target="_blank" rel="noopener"
              class="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold shrink-0">Ingatkan WA</a>
          </div>
        `).join('')}
      </div>

      <div class="p-4 rounded-2xl bg-surface border border-hairline space-y-2">
        <p class="text-[11px] text-muted">Aktivitas Admin terbaru</p>
        <div class="space-y-2">
          ${sim.auditLogs.slice(0, 6).map(log => `
            <div class="flex items-start gap-2.5 text-[11px] border-t border-hairline pt-2 first:border-0 first:pt-0">
              <span class="font-mono-num text-[10px] sim-text font-medium shrink-0 mt-0.5">${escapeHtml(log.time)}</span>
              <p class="text-zinc-300 leading-snug"><span class="text-chalk font-medium">${escapeHtml(log.actor)}</span> · ${escapeHtml(log.action)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderAllSim() {
  if (!sim) sim = loadSimState();
  applySimBranding();

  // Brand Presets (present on index.html, omitted on demo.html)
  const presetWrap = document.getElementById('brand-preset-buttons');
  if (presetWrap) {
    const activeLabel = document.getElementById('active-preset-label');
    if (activeLabel) activeLabel.textContent = sim.gym.name;
    presetWrap.innerHTML = BRAND_PRESETS.map(p => {
      const active = sim.presetId === p.id;
      return `
        <button type="button" onclick="applyBrandPreset('${p.id}')"
          class="p-2.5 rounded-lg border text-left transition flex items-center gap-2 ${active ? 'bg-elevated border-gold text-chalk' : 'bg-surface border-hairline text-muted hover:text-chalk'}">
          <span class="w-3 h-3 rounded-full shrink-0" style="background:${p.color}"></span>
          <span class="text-[11px] font-bold truncate">${escapeHtml(p.name)}</span>
        </button>
      `;
    }).join('');
  }

  // Top 3-Role Switcher
  const pendingCount = getPendingTxs().length;
  const bMem = document.getElementById('sim-btn-member');
  const bAdm = document.getElementById('sim-btn-admin');
  const bOwn = document.getElementById('sim-btn-owner');

  if (bMem) bMem.className = `py-1.5 px-2.5 rounded-lg text-[11px] font-semibold transition flex items-center justify-center gap-1 ${sim.role === 'member' ? 'sim-bg sim-on-accent shadow-sm' : 'text-muted hover:text-chalk'}`;
  if (bAdm) bAdm.className = `py-1.5 px-2.5 rounded-lg text-[11px] font-semibold transition flex items-center justify-center gap-1 relative ${sim.role === 'admin' ? 'sim-bg sim-on-accent shadow-sm' : 'text-muted hover:text-chalk'}`;
  if (bOwn) bOwn.className = `py-1.5 px-2.5 rounded-lg text-[11px] font-semibold transition flex items-center justify-center gap-1 ${sim.role === 'owner' ? 'sim-bg sim-on-accent shadow-sm' : 'text-muted hover:text-chalk'}`;

  // Viewport
  const vp = document.getElementById('sim-viewport');
  if (vp) {
    if (sim.role === 'member') vp.innerHTML = renderSimMemberScreen();
    else if (sim.role === 'admin') vp.innerHTML = renderSimAdminScreen();
    else vp.innerHTML = renderSimOwnerScreen();
  }

  // Bottom Nav
  let items = [], cur = '', fn = '';
  if (sim.role === 'member') {
    items = [
      { id: 'beranda', label: 'Beranda', ico: 'home' },
      { id: 'jadwal', label: 'Jadwal', ico: 'calendar' },
      { id: 'jadwalku', label: 'Jadwalku', ico: 'bookmark' }
    ];
    cur = sim.memberTab; fn = 'simSwitchMemTab';
  } else if (sim.role === 'admin') {
    items = [
      { id: 'hari_ini', label: 'Hari Ini', ico: 'clipboard' },
      { id: 'jadwal', label: 'Jadwal', ico: 'calendar' },
      { id: 'paket', label: 'Paket', ico: 'tag' },
      { id: 'member', label: 'Member', ico: 'users', badge: pendingCount },
      { id: 'atur', label: 'Brand', ico: 'sliders' }
    ];
    cur = sim.adminTab; fn = 'simSwitchAdmTab';
  } else {
    items = [
      { id: 'ringkasan', label: 'Ringkasan', ico: 'barChart' },
      { id: 'transaksi', label: 'Transaksi', ico: 'receipt' },
      { id: 'analitik', label: 'Analitik', ico: 'trendingUp' }
    ];
    cur = sim.ownerTab; fn = 'simSwitchOwnTab';
  }

  const nav = document.getElementById('sim-bottom-nav');
  if (nav) {
    nav.innerHTML = items.map(it => {
      const act = it.id === cur;
      return `
        <button onclick="${fn}('${it.id}')" class="flex-1 flex flex-col items-center justify-center py-1 relative transition ${act ? 'sim-text' : 'text-zinc-500 hover:text-zinc-300'}">
          <div class="relative">
            ${sIcon(it.ico, 'w-[18px] h-[18px]')}
            ${it.badge > 0 ? `<span class="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full sim-bg sim-on-accent font-mono-num text-[8px] font-bold flex items-center justify-center">${it.badge}</span>` : ''}
          </div>
          <span class="text-[10px] mt-1 ${act ? 'font-semibold' : 'font-medium'}">${it.label}</span>
        </button>
      `;
    }).join('');
  }
}

let simClockInterval = null;
function startSimClock() {
  const clk = document.getElementById('sim-clock');
  if (!clk) return;
  const tick = () => { clk.textContent = nowTimeStr(); };
  tick();
  if (simClockInterval) clearInterval(simClockInterval);
  simClockInterval = setInterval(tick, 30000);
}

// Public initializer for per-gym demo pages (/demo/<slug>)
function initSasanaDemo(slug, gymConfig) {
  SIM_STORAGE_KEY = `sasana_demo_sim_v1_${slug}`;
  DEMO_GYM_CONFIG = gymConfig;
  sim = loadSimState();
  startSimClock();
  renderAllSim();
}

// Auto-initialize on index.html unless page sets SASANA_SIM_MANUAL_INIT = true
if (!window.SASANA_SIM_MANUAL_INIT) {
  window.addEventListener('DOMContentLoaded', () => {
    sim = loadSimState();
    startSimClock();
    renderAllSim();
  });
}
