/* PoultryGuard Pro: κοινός πυρήνας API για τον τοπικό διακομιστή και για λειτουργία χωρίς εγγράψιμο δίσκο. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PG = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const DEMO_CODE = 'NITSIAKOS';
  const USERS = {
    nitsiakos: { password: 'owner2026', role: 'owner', name: 'Νιτσιάκος (Ιδιοκτήτης)' },
    papadopoulos: { password: 'farmer2026', role: 'farmer', name: 'Γιώργος Παπαδόπουλος' },
    parousiasi: { password: 'demo2026', role: 'presenter', name: 'Παρουσίαση (Demo)' },
  };

  const HARVEST_AGE = 42, DOWNTIME = 12;
  const TARGET = [[0, 42], [7, 190], [14, 480], [21, 900], [24, 1090], [28, 1450], [35, 2000], [42, 2550]];
  const ASSUME = { feedPrice: 0.42, chickPrice: 0.58, otherPerBird: 0.16, growerFee: 0.17, sellPrice: 1.3, groupFcr: 1.64, groupMort: 3.2, energyKwh: 0.17,
    group: { barns: 142, birds: 2840000, avgFinalKg: 2.45, cyclesPerYear: 6 }, truckKg: 9000, shrinkPerHour: 0.2 };
  const BASE = { dead: 180, feed: 28025, weight: 1010, water: 3950 };
  const VAX = [
    { day: 1, name: 'Newcastle + Βρογχίτιδα (IB/ND) - ψεκασμός' },
    { day: 12, name: 'Gumboro (IBD) - 1η δόση' },
    { day: 19, name: 'Gumboro (IBD) - 2η δόση' },
    { day: 26, name: 'Newcastle LaSota - ενισχυτικό' },
  ];
  const HIST0 = [
    { day: 17, dead: 6, feed: 1350, water: 2900, temp: 28.0, weight: 640 }, { day: 18, dead: 7, feed: 1480, water: 3100, temp: 27.6, weight: 700 },
    { day: 19, dead: 8, feed: 1600, water: 3300, temp: 27.2, weight: 760 }, { day: 20, dead: 7, feed: 1720, water: 3500, temp: 26.9, weight: 820 },
    { day: 21, dead: 9, feed: 1850, water: 3650, temp: 26.7, weight: 880 }, { day: 22, dead: 8, feed: 1930, water: 3800, temp: 26.6, weight: 945 },
    { day: 23, dead: 9, feed: 2000, water: 3950, temp: 26.5, weight: 1010 },
  ];
  const BARN0 = [
    { id: 'ioa', farmer: 'Κ. Ζαφειρίου', place: 'Ιωάννινα', phone: '26510 xx 101', age: 31, init: 18600, mort: 1.1, fcr: 1.52, wf: 0.99, temp: 24.8, hum: 61, nh3: 12, co2: 1800, silo: [16000, 10500], energy: 95, xy: [150, 125], m2: 1800, breed: 'ross308' },
    { id: 'pog', farmer: 'Γ. Παπαδόπουλος', place: 'Πωγώνι', phone: '26550 xx 733', age: 24, init: 20000, silo: [12000, 9000], energy: 130, xy: [92, 62], m2: 2000, live: true, breed: 'ross308' },
    { id: 'kon', farmer: 'Ν. Τσιρώνης', place: 'Κόνιτσα', phone: '26550 xx 214', age: 19, init: 15580, mort: 2.4, fcr: 1.71, wf: 0.9, temp: 29.4, hum: 66, nh3: 14, co2: 2300, silo: [12000, 6200], energy: 180, xy: [150, 38], m2: 1500, breed: 'cobb500' },
    { id: 'art', farmer: 'Α. Γκούμας', place: 'Άρτα', phone: '26810 xx 377', age: 36, init: 22470, mort: 1.4, fcr: 1.68, wf: 0.93, temp: 23.1, hum: 64, nh3: 16, co2: 2100, silo: [16000, 8000], energy: 80, xy: [118, 228], m2: 2200, breed: 'ross308' },
    { id: 'zit', farmer: 'Μ. Κατσάρης', place: 'Ζίτσα', phone: '26510 xx 482', age: 27, init: 16990, mort: 1.4, fcr: 1.58, wf: 0.96, temp: 25.2, hum: 70, nh3: 24, co2: 2600, silo: [12000, 7800], energy: 110, xy: [108, 92], m2: 1700, breed: 'cobb500' },
    { id: 'igo', farmer: 'Ε. Παπαναστασίου', place: 'Ηγουμενίτσα', phone: '26650 xx 590', age: 12, init: 19420, mort: 0.6, fcr: 1.31, wf: 1.02, temp: 29.8, hum: 58, nh3: 8, co2: 1600, silo: [12000, 5200], energy: 210, xy: [38, 112], m2: 1900, breed: 'ross308' },
  ];
  const MEDS0 = [
    { id: 'm1', barn: 'art', name: 'Ενροφλοξασίνη', kind: 'antibiotic', startAge: 33, days: 5, wd: 8, by: 'Κτην. Μ. Ράπτης' },
    { id: 'm2', barn: 'kon', name: 'Βιταμίνες / ηλεκτρολύτες', kind: 'vitamin', startAge: 17, days: 3, wd: 0, by: 'Ν. Τσιρώνης' },
    { id: 'm3', barn: 'zit', name: 'Αμπρόλιο (αντικοκκιδιακό)', kind: 'coccid', startAge: 24, days: 3, wd: 3, by: 'Μ. Κατσάρης' },
    { id: 'm4', barn: 'ioa', name: 'Δοξυκυκλίνη', kind: 'antibiotic', startAge: 20, days: 5, wd: 7, by: 'Κτην. Μ. Ράπτης' },
  ];
  const VISITS0 = [
    { id: 'v1', barn: 'kon', inDays: 0, time: '11:00', reason: 'Έλεγχος θνησιμότητας & θερμοκρασίας', status: 'planned' },
    { id: 'v2', barn: 'art', inDays: 1, time: '09:00', reason: 'Έλεγχος αγωγής & περιόδου αναμονής', status: 'planned' },
    { id: 'v3', barn: 'ioa', inDays: -9, time: '10:00', reason: 'Τακτική επίσκεψη', status: 'done' },
    { id: 'v4', barn: 'zit', inDays: -6, time: '12:30', reason: 'Δειγματοληψία κοκκιδίωσης', status: 'done' },
    { id: 'v5', barn: 'pog', inDays: -12, time: '09:30', reason: 'Τακτική επίσκεψη', status: 'done' },
    { id: 'v6', barn: 'igo', inDays: -4, time: '10:30', reason: 'Έλεγχος υποδοχής νεοσσών', status: 'done' },
  ];
  const DELIV0 = [{ id: 'd1', barn: 'zit', inDays: 2, tons: 8, status: 'planned' }];
  const COSTS0 = [
    { id: 'c1', cat: 'Ζωοτροφές', desc: 'Παραδόσεις τροφής - εβδομάδα 50', amount: 118400, date: '2026-12-14' },
    { id: 'c2', cat: 'Νεοσσοί', desc: 'Τοποθέτηση 19.420 νεοσσών (Ηγουμενίτσα)', amount: 11264, date: '2026-12-08' },
    { id: 'c3', cat: 'Φάρμακα/Εμβόλια', desc: 'Εμβόλια Gumboro/ND & αντιβιοτικά', amount: 6350, date: '2026-12-11' },
    { id: 'c4', cat: 'Ενέργεια', desc: 'Υγραέριο & ρεύμα (θάλαμοι)', amount: 8900, date: '2026-12-15' },
    { id: 'c5', cat: 'Μεταφορές', desc: 'Μεταφορά ζωοτροφής & ζώντων', amount: 7200, date: '2026-12-16' },
    { id: 'c6', cat: 'Αμοιβές παραγωγών', desc: 'Προκαταβολές παραγωγών', amount: 14500, date: '2026-12-17' },
  ];
  const EVENTS0 = [
    { who: 'Σύστημα', barn: 'art', type: 'Φάρμακο', text: 'Καταγράφηκε αγωγή: Ενροφλοξασίνη (5 ημέρες, αναμονή 8 ημέρες)', ago: 3 * 86400000 },
    { who: 'Κτην. Μ. Ράπτης', barn: 'ioa', type: 'Επίσκεψη', text: 'Ολοκληρώθηκε τακτική επίσκεψη', ago: 9 * 86400000 },
    { who: 'Σύστημα', barn: 'pog', type: 'Εμβόλιο', text: 'Gumboro 2η δόση - ολοκληρώθηκε', ago: 5 * 86400000 },
    { who: 'Σύστημα', barn: 'kon', type: 'Ειδοποίηση', text: 'Συναγερμός θνησιμότητας 2,4% - άνοιξε επίσκεψη', ago: 2 * 3600000 },
  ];
  const TASKS0 = [
    { id: 't1', t: 'Έλεγχος και καθαρισμός ποτιστρών', time: '08:30' },
    { id: 't2', t: 'Έλεγχος αερισμού & υγρασίας', time: '12:00' },
    { id: 't3', t: 'Απομάκρυνση νεκρών πτηνών & καταγραφή', time: '17:00' },
    { id: 't4', t: 'Έλεγχος κατάστασης στρωμνής', time: '18:30' },
  ];
  const TIMES = { 'mort:kon': '08:12', 'wd:art': '07:40', 'nh3:zit': '06:55', 'fcr:zit': '06:30', 'temp:kon': '08:12', 'silo:art': '07:05', 'fcr:kon': '08:12', 'fcr:art': '07:40' };
  const BATCHES0 = [
    { id: 'pog-s26', barn: 'pog', place: 'Πωγώνι', farmer: 'Γ. Παπαδόπουλος', season: 'Άνοιξη 2026', breed: 'ross308', placed: 20000, harvested: 19440, finalW: 2520, fcr: 1.62, mort: 2.8, epef: 348, costPerKg: 1.18, finalKg: 48989 },
    { id: 'pog-w26', barn: 'pog', place: 'Πωγώνι', farmer: 'Γ. Παπαδόπουλος', season: 'Χειμώνας 2026', breed: 'ross308', placed: 20000, harvested: 19180, finalW: 2460, fcr: 1.74, mort: 4.1, epef: 312, costPerKg: 1.29, finalKg: 47183 },
    { id: 'art-k26', barn: 'art', place: 'Άρτα', farmer: 'Α. Γκούμας', season: 'Καλοκαίρι 2026', breed: 'ross308', placed: 22400, harvested: 21862, finalW: 2610, fcr: 1.58, mort: 2.4, epef: 372, costPerKg: 1.14, finalKg: 57060 },
    { id: 'kon-f25', barn: 'kon', place: 'Κόνιτσα', farmer: 'Ν. Τσιρώνης', season: 'Φθινόπωρο 2025', breed: 'cobb500', placed: 15600, harvested: 14882, finalW: 2488, fcr: 1.79, mort: 4.6, epef: 291, costPerKg: 1.33, finalKg: 37026 },
    { id: 'zit-s26', barn: 'zit', place: 'Ζίτσα', farmer: 'Μ. Κατσάρης', season: 'Άνοιξη 2026', breed: 'cobb500', placed: 17000, harvested: 16558, finalW: 2684, fcr: 1.60, mort: 2.6, epef: 364, costPerKg: 1.16, finalKg: 44442 },
    { id: 'igo-k25', barn: 'igo', place: 'Ηγουμενίτσα', farmer: 'Ε. Παπαναστασίου', season: 'Καλοκαίρι 2025', breed: 'ross308', placed: 19400, harvested: 18799, finalW: 2555, fcr: 1.66, mort: 3.1, epef: 339, costPerKg: 1.21, finalKg: 48031 },
  ];
  const FLOCK_SEASONS = [
    ['h24', 'Χειμώνας 2024', '2025-01-18'],
    ['a25', 'Άνοιξη 2025', '2025-04-22'],
    ['k25', 'Καλοκαίρι 2025', '2025-07-28'],
    ['f25', 'Φθινόπωρο 2025', '2025-11-04'],
    ['w26', 'Χειμώνας 2026', '2026-02-16'],
    ['s26', 'Άνοιξη 2026', '2026-05-20'],
    ['k26', 'Καλοκαίρι 2026', '2026-08-24'],
  ];
  const BARN_META = {
    ioa: { place: 'Ιωάννινα', farmer: 'Κ. Ζαφειρίου', breed: 'ross308', placed: 18600 },
    pog: { place: 'Πωγώνι', farmer: 'Γ. Παπαδόπουλος', breed: 'ross308', placed: 20000 },
    kon: { place: 'Κόνιτσα', farmer: 'Ν. Τσιρώνης', breed: 'cobb500', placed: 15600 },
    art: { place: 'Άρτα', farmer: 'Α. Γκούμας', breed: 'ross308', placed: 22400 },
    zit: { place: 'Ζίτσα', farmer: 'Μ. Κατσάρης', breed: 'cobb500', placed: 17000 },
    igo: { place: 'Ηγουμενίτσα', farmer: 'Ε. Παπαναστασίου', breed: 'ross308', placed: 19400 },
  };
  (function seedFlocks() {
    const have = new Set(BATCHES0.map((b) => b.id));
    const drift = { h24: 0.08, a25: 0.03, k25: 0.06, f25: 0.01, w26: 0.05, s26: -0.01, k26: 0.02 };
    Object.keys(BARN_META).forEach((barn, bi) => {
      const meta = BARN_META[barn];
      FLOCK_SEASONS.forEach((season, si) => {
        const id = barn + '-' + season[0];
        if (have.has(id)) return;
        const wobble = ((bi * 3 + si) % 5) * 0.01;
        const fcr = Math.round((1.58 + drift[season[0]] + wobble + (meta.breed === 'cobb500' ? 0.03 : 0)) * 100) / 100;
        const mort = Math.round((2.6 + drift[season[0]] * 18 + wobble * 8) * 10) / 10;
        const finalW = Math.round(2580 - drift[season[0]] * 900 - wobble * 400 + (meta.breed === 'cobb500' ? 40 : 0));
        const harvested = Math.round(meta.placed * (1 - mort / 100));
        const epef = Math.round(((100 - mort) * (finalW / 1000)) / (42 * fcr) * 100);
        const costPerKg = Math.round((fcr * 0.42 + 0.74 / (finalW / 1000) + 0.17) * 100) / 100;
        BATCHES0.push({ id, barn, place: meta.place, farmer: meta.farmer, season: season[1], breed: meta.breed, placed: meta.placed, harvested, finalW, fcr, mort, epef, costPerKg, finalKg: Math.round(harvested * finalW / 1000), ended: season[2] });
      });
    });
    const ended = { 'pog-s26': '2026-05-20', 'pog-w26': '2026-02-16', 'art-k26': '2026-08-24', 'kon-f25': '2025-11-04', 'zit-s26': '2026-05-20', 'igo-k25': '2025-07-28' };
    BATCHES0.forEach((b) => { if (!b.ended) b.ended = ended[b.id] || '2026-05-20'; });
  })();
  const HATCHERY0 = {
    houses: [
      { id: 'h1', name: 'Εκκολαπτήριο Ιωαννίνων', setters: 12, capacity: 198000 },
      { id: 'h2', name: 'Εκκολαπτήριο Άρτας', setters: 8, capacity: 132000 },
    ],
    parents: [
      { id: 'p1', code: 'R308-A12', breed: 'ross308', house: 'Μονάδα γονέων Βουνοπλαγιάς', ageWeeks: 42, eggsSet: 186400, hatchability: 84.6, chicks: 157694, date: '2026-12-08' },
      { id: 'p2', code: 'R308-A09', breed: 'ross308', house: 'Μονάδα γονέων Ζίτσας', ageWeeks: 48, eggsSet: 164200, hatchability: 82.1, chicks: 134808, date: '2026-12-02' },
      { id: 'p3', code: 'C500-B07', breed: 'cobb500', house: 'Μονάδα γονέων Κόνιτσας', ageWeeks: 36, eggsSet: 142800, hatchability: 83.4, chicks: 119095, date: '2026-12-11' },
      { id: 'p4', code: 'C500-B04', breed: 'cobb500', house: 'Μονάδα γονέων Πωγωνίου', ageWeeks: 51, eggsSet: 128400, hatchability: 79.8, chicks: 102463, date: '2026-11-28' },
    ],
    placements: [
      { id: 'pl1', barn: 'igo', date: '2026-12-08', chicks: 19420, breed: 'ross308', parent: 'R308-A12', hatchability: 84.6, hatchery: 'Εκκολαπτήριο Ιωαννίνων', grade: 'Α' },
      { id: 'pl2', barn: 'pog', date: '2026-11-27', chicks: 20000, breed: 'ross308', parent: 'R308-A09', hatchability: 82.1, hatchery: 'Εκκολαπτήριο Ιωαννίνων', grade: 'Α' },
      { id: 'pl3', barn: 'kon', date: '2026-12-02', chicks: 15580, breed: 'cobb500', parent: 'C500-B07', hatchability: 83.4, hatchery: 'Εκκολαπτήριο Άρτας', grade: 'Α' },
      { id: 'pl4', barn: 'zit', date: '2026-11-24', chicks: 16990, breed: 'cobb500', parent: 'C500-B07', hatchability: 83.4, hatchery: 'Εκκολαπτήριο Άρτας', grade: 'Α' },
      { id: 'pl5', barn: 'art', date: '2026-11-15', chicks: 22470, breed: 'ross308', parent: 'R308-A12', hatchability: 84.6, hatchery: 'Εκκολαπτήριο Ιωαννίνων', grade: 'Α' },
      { id: 'pl6', barn: 'ioa', date: '2026-11-20', chicks: 18600, breed: 'ross308', parent: 'R308-A09', hatchability: 82.1, hatchery: 'Εκκολαπτήριο Ιωαννίνων', grade: 'Α' },
    ],
  };
  const FEED0 = {
    stock: [
      { id: 'starter', name: 'Νεοσσών', phase: 'εκκίνηση', tons: 86.4, costPerTon: 468, silo: 'Σιλό Α' },
      { id: 'grower', name: 'Ανάπτυξης', phase: 'ανάπτυξη', tons: 242, costPerTon: 441, silo: 'Σιλό Β' },
      { id: 'finisher', name: 'Τελικής πάχυνσης', phase: 'τελική', tons: 168.5, costPerTon: 424, silo: 'Σιλό Γ' },
    ],
    dispatches: [
      { id: 'fd1', date: '2026-12-16', barn: 'zit', phase: 'grower', tons: 8, costPerTon: 441, truck: 'Φ-18', status: 'planned' },
      { id: 'fd2', date: '2026-12-14', barn: 'pog', phase: 'grower', tons: 12, costPerTon: 441, truck: 'Φ-12', status: 'delivered' },
      { id: 'fd3', date: '2026-12-13', barn: 'art', phase: 'finisher', tons: 16, costPerTon: 424, truck: 'Φ-07', status: 'delivered' },
      { id: 'fd4', date: '2026-12-12', barn: 'ioa', phase: 'finisher', tons: 14, costPerTon: 424, truck: 'Φ-03', status: 'delivered' },
      { id: 'fd5', date: '2026-12-10', barn: 'kon', phase: 'grower', tons: 10, costPerTon: 441, truck: 'Φ-12', status: 'delivered' },
      { id: 'fd6', date: '2026-12-08', barn: 'igo', phase: 'starter', tons: 6, costPerTon: 468, truck: 'Φ-21', status: 'delivered' },
    ],
  };
  const MORT_KNOTS = {
    ross308: [[0, 0], [7, 1.0], [14, 1.4], [21, 1.8], [28, 2.2], [35, 2.6], [42, 3.0]],
    cobb500: [[0, 0], [7, 1.1], [14, 1.6], [21, 2.0], [28, 2.5], [35, 3.0], [42, 3.5]],
  };
  const BREED_NAME = { ross308: 'Ross 308', cobb500: 'Cobb 500' };

  const lerpKnots = (knots, d) => { for (let i = 1; i < knots.length; i++) if (d <= knots[i][0]) { const [d0, v0] = knots[i - 1], [d1, v1] = knots[i]; return v0 + ((d - d0) / (d1 - d0)) * (v1 - v0); } return knots[knots.length - 1][1]; };
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const targetAt = (d) => { for (let i = 1; i < TARGET.length; i++) if (d <= TARGET[i][0]) { const [d0, g0] = TARGET[i - 1], [d1, g1] = TARGET[i]; return g0 + ((d - d0) / (d1 - d0)) * (g1 - g0); } return 2550; };
  const idealTemp = (a) => (a <= 7 ? [30, 33] : a <= 14 ? [27, 30] : a <= 21 ? [24, 27] : a <= 28 ? [22, 26] : [20, 24]);
  const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
  const f = (n, d = 0) => Number(n).toLocaleString('el-GR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const round2 = (n) => Math.round(n * 100) / 100;
  const num = (v, lo, hi) => (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi ? v : null);
  const opt = (v, lo, hi) => (v === undefined || v === null || v === '' ? undefined : num(v, lo, hi));
  const str = (v, n) => String(v == null ? '' : v).slice(0, n);
  const clone = (x) => JSON.parse(JSON.stringify(x));

  function randHex(n) {
    const a = new Uint8Array(n);
    const c = typeof crypto !== 'undefined' ? crypto : null;
    if (c && c.getRandomValues) c.getRandomValues(a);
    else if (typeof require === 'function') require('crypto').randomFillSync(a);
    else for (let i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 256);
    return Array.from(a, (x) => x.toString(16).padStart(2, '0')).join('');
  }
  const uid = () => randHex(4);

  function sha256hex(ascii) {
    function rr(n, x) { return (x >>> n) | (x << (32 - n)); }
    const K = sha256hex.K || (sha256hex.K = (() => {
      const p = []; let n = 2;
      while (p.length < 64) { let prime = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { prime = false; break; } if (prime) p.push(n); n++; }
      return p.map((x) => Math.floor((Math.pow(x, 1 / 3) % 1) * 4294967296));
    })());
    const H = sha256hex.H || (sha256hex.H = (() => {
      const p = []; let n = 2;
      while (p.length < 8) { let prime = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { prime = false; break; } if (prime) p.push(n); n++; }
      return p.map((x) => Math.floor((Math.pow(x, 1 / 2) % 1) * 4294967296));
    })());
    const bytes = [];
    for (let i = 0; i < ascii.length; i++) {
      const c = ascii.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) bytes.push(192 | (c >> 6), 128 | (c & 63));
      else bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 255);
    const h = H.slice();
    for (let off = 0; off < bytes.length; off += 64) {
      const w = new Array(64);
      for (let i = 0; i < 16; i++) w[i] = (bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3];
      for (let i = 16; i < 64; i++) {
        const s0 = rr(7, w[i - 15]) ^ rr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
        const s1 = rr(17, w[i - 2]) ^ rr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f0, g, hh] = h;
      for (let i = 0; i < 64; i++) {
        const S1 = rr(6, e) ^ rr(11, e) ^ rr(25, e);
        const ch = (e & f0) ^ (~e & g);
        const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
        const S0 = rr(2, a) ^ rr(13, a) ^ rr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        hh = g; g = f0; f0 = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f0) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    return h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const hashPw = (password, salt) => { let h = salt + ':' + password; for (let i = 0; i < 800; i++) h = sha256hex(h); return h; };

  function runout(level, daily, deliveries) {
    let l = level;
    for (let t = 1; t <= 30; t++) { for (const d of deliveries) if (d.inDays === t) l += d.tons * 1000; l -= daily; if (l <= 0) return t - 1 + Math.max(0, (l + daily) / daily); }
    return 30;
  }
  function medInfo(m, age) {
    const endAge = m.startAge + m.days - 1, wdEnd = endAge + m.wd, earliest = Math.max(m.wd ? wdEnd + 1 : endAge + 1, 1);
    const state = age <= endAge ? 'treating' : age <= wdEnd ? 'withdrawal' : 'done';
    return { ...m, endAge, wdEnd, earliest, state, remaining: state === 'done' ? 0 : earliest - age, blocks: m.wd > 0 && earliest > HARVEST_AGE, delay: Math.max(0, earliest - HARVEST_AGE) };
  }

  function freshDemo() {
    return {
      today: null, entries: HIST0.map((x) => ({ ...x })), alertState: {}, vaxDone: {}, tasksDone: {},
      batches: BATCHES0.map((x) => ({ ...x })), hatchery: clone(HATCHERY0), feed: clone(FEED0),
      meds: MEDS0.map((x) => ({ ...x })), visits: VISITS0.map((x) => ({ ...x })), deliveries: DELIV0.map((x) => ({ ...x })), costs: COSTS0.map((x) => ({ ...x })),
      problems: [], events: EVENTS0.map((e) => ({ ts: Date.now() - e.ago, who: e.who, barn: e.barn, type: e.type, text: e.text })), updatedAt: 0,
      guestBarns: [],
    };
  }
  function freshCompany(code, name) {
    return {
      code, name, demo: false,
      barns: [], batches: [],
      hatchery: { houses: [], parents: [], placements: [] },
      feed: { stock: [
        { id: 'starter', name: 'Νεοσσών', phase: 'εκκίνηση', tons: 12, costPerTon: 468, silo: 'Σιλό Α' },
        { id: 'grower', name: 'Ανάπτυξης', phase: 'ανάπτυξη', tons: 18, costPerTon: 441, silo: 'Σιλό Β' },
        { id: 'finisher', name: 'Τελικής πάχυνσης', phase: 'τελική', tons: 10, costPerTon: 424, silo: 'Σιλό Γ' },
      ], dispatches: [] },
      meds: [], visits: [], deliveries: [], costs: [], problems: [], events: [],
      alertState: {}, vaxDone: {}, tasksDone: {}, updatedAt: 0, today: null,
    };
  }
  function blankDb() {
    return { sessions: {}, accounts: {}, companies: { [DEMO_CODE]: { code: DEMO_CODE, name: 'Νιτσιάκος', demo: true } }, ...freshDemo() };
  }
  function normalize(parsed) {
    const db = blankDb();
    if (parsed && typeof parsed === 'object') {
      if (parsed.sessions) db.sessions = parsed.sessions;
      if (parsed.accounts) db.accounts = parsed.accounts;
      if (parsed.companies) db.companies = { ...db.companies, ...parsed.companies };
      if (Array.isArray(parsed.entries) && Array.isArray(parsed.visits) && Array.isArray(parsed.meds) && Array.isArray(parsed.events)) {
        ['today', 'entries', 'alertState', 'vaxDone', 'tasksDone', 'batches', 'hatchery', 'feed', 'meds', 'visits', 'deliveries', 'costs', 'problems', 'events', 'updatedAt', 'guestBarns'].forEach((k) => {
          if (parsed[k] !== undefined) db[k] = parsed[k];
        });
      }
    }
    if (!db.companies[DEMO_CODE]) db.companies[DEMO_CODE] = { code: DEMO_CODE, name: 'Νιτσιάκος', demo: true };
    if (!Array.isArray(db.guestBarns)) db.guestBarns = [];
    if (!db.accounts) db.accounts = {};
    if (!db.sessions) db.sessions = {};
    return db;
  }

  function createApi(opts) {
    const BREED_RAW = opts.breeds;
    const breedDays = (id) => {
      const raw = BREED_RAW[id];
      return raw.weight.map((weight, day) => ({ day, weight, fcr: raw.fcr[day] == null ? null : raw.fcr[day], mort: Math.round(lerpKnots(MORT_KNOTS[id], day) * 100) / 100 }));
    };
    const BREEDS = { ross308: breedDays('ross308'), cobb500: breedDays('cobb500') };
    const standardAt = (breed, age) => { const id = BREEDS[breed] ? breed : 'ross308'; const day = Math.max(0, Math.min(42, Math.round(age))); return BREEDS[id][day]; };
    const breedCatalog = () => ({
      ross308: { id: 'ross308', name: 'Ross 308', days: BREEDS.ross308 },
      cobb500: { id: 'cobb500', name: 'Cobb 500', days: BREEDS.cobb500 },
      note: 'Βάρος και αθροιστικό FCR: στόχοι απόδοσης 2022 (as-hatched). Η σωρευτική θνησιμότητα είναι ενδεικτικός στόχος ομίλου ανά φυλή.',
    });

    let db = normalize(opts.load ? opts.load() : null);
    const persist = () => { if (opts.save) opts.save(db); };
    const touchScope = (scope) => { scope.state.updatedAt = Date.now(); };

    function scopeOf(ses) {
      const code = (ses && ses.companyCode) || DEMO_CODE;
      if (code === DEMO_CODE) {
        return { demo: true, code: DEMO_CODE, name: 'Νιτσιάκος', state: db, barns: () => BARN0.concat(db.guestBarns || []) };
      }
      const c = db.companies[code];
      if (!c || c.demo) return null;
      return { demo: false, code, name: c.name, state: c, barns: () => c.barns || [] };
    }
    function findBarn(scope, id) { return scope.barns().find((b) => b.id === id); }
    function barnIds(scope) { return scope.barns().map((b) => b.id); }
    function livePack(scope, b) {
      if (b.id === 'pog' && !b.custom) return { today: scope.state.today, entries: scope.state.entries || [], demoLive: true };
      return { today: b.today || null, entries: b.entries || [], demoLive: false };
    }

    function calcBarn(scope, b) {
      const age = b.age; let dead, feedCum, weight, temp, hum, nh3, co2, siloLevel, dead7 = [], water7 = [], feed7 = [], pop, wpts;
      const pack = b.live ? livePack(scope, b) : null;
      if (b.live && pack.demoLive) {
        const t = pack.today; const s = (t ? [...pack.entries, { day: 24, ...t }] : pack.entries).slice(-7);
        dead = BASE.dead + (t ? t.dead : 0); feedCum = BASE.feed + (t ? t.feed : 0); weight = t ? t.weight : BASE.weight;
        temp = t ? t.temp : 25.5; hum = t && t.hum != null ? t.hum : 61; nh3 = t && t.nh3 != null ? t.nh3 : 11; co2 = 1900;
        siloLevel = b.silo[1] - (t ? t.feed : 0); dead7 = s.map((x) => x.dead); water7 = s.map((x) => x.water); feed7 = s.map((x) => x.feed); pop = b.init - dead;
        wpts = [[0, 42], [7, 185], [14, 470], [21, 880], [24, weight]];
      } else if (b.live) {
        const t = pack.today; const hist = t ? [...pack.entries, { day: age, ...t }] : pack.entries;
        const s = hist.slice(-7);
        dead = hist.reduce((n, x) => n + (x.dead || 0), 0);
        feedCum = hist.reduce((n, x) => n + (x.feed || 0), 0);
        const last = hist[hist.length - 1];
        weight = last ? last.weight : Math.round(standardAt(b.breed, age).weight);
        temp = last ? last.temp : 25.5; hum = last && last.hum != null ? last.hum : 60; nh3 = last && last.nh3 != null ? last.nh3 : 10; co2 = 1800;
        siloLevel = (b.silo ? b.silo[1] : 8000) - (t ? t.feed : 0);
        dead7 = s.length ? s.map((x) => x.dead) : [0]; water7 = s.length ? s.map((x) => x.water) : [1]; feed7 = s.length ? s.map((x) => x.feed) : [1];
        pop = Math.max(0, b.init - dead);
        wpts = [[0, 42]]; for (let d = 7; d < age; d += 7) wpts.push([d, Math.round(standardAt(b.breed, d).weight)]); wpts.push([age, weight]);
      } else {
        dead = Math.round((b.init * b.mort) / 100); pop = b.init - dead; weight = Math.round(targetAt(age) * b.wf);
        feedCum = b.fcr * pop * (weight / 1000); temp = b.temp; hum = b.hum; nh3 = b.nh3; co2 = b.co2; siloLevel = b.silo[1];
        const base = (b.init * b.mort) / 100 / age;
        for (let i = 0; i < 7; i++) {
          const d = age - 6 + i; const ramp = b.id === 'kon' ? 1 + i * 0.04 : 1;
          dead7.push(Math.max(1, Math.round(base * (0.8 + 0.4 * rnd(i, age)) * ramp)));
          const fd = Math.round(pop * d * 0.0044 * (0.96 + 0.08 * rnd(i, age + 5))); feed7.push(fd);
          water7.push(Math.round(fd * 1.9 * (0.96 + 0.08 * rnd(i, age + 9))));
        }
        wpts = [[0, 42]]; for (let d = 7; d < age; d += 7) wpts.push([d, Math.round(targetAt(d) * b.wf)]); wpts.push([age, weight]);
      }
      const dailyFeed = feed7[feed7.length - 1] || 1;
      const safePop = Math.max(pop, 1);
      let fcr = feedCum > 0 ? feedCum / (safePop * (weight / 1000)) : (standardAt(b.breed, age).fcr || 1.4);
      if (!isFinite(fcr) || fcr <= 0) fcr = 1.4;
      const mort = b.init ? (dead / b.init) * 100 : 0;
      const epef = Math.round(((100 - mort) * (weight / 1000)) / (Math.max(age, 1) * fcr) * 100);
      const finalW = Math.round((weight / targetAt(Math.max(age, 1))) * 2550);
      const finalFcr = fcr + (HARVEST_AGE - age) * 0.008;
      const finalMort = mort + (HARVEST_AGE - age) * 0.045;
      const finalEpef = Math.round(((100 - finalMort) * (finalW / 1000)) / (HARVEST_AGE * finalFcr) * 100);
      const finalKg = Math.round((b.init * (1 - finalMort / 100) * finalW) / 1000);
      const costPerKg = finalFcr * ASSUME.feedPrice + (ASSUME.chickPrice + ASSUME.otherPerBird) / (finalW / 1000) + ASSUME.growerFee;
      const meds = (scope.state.meds || []).filter((m) => m.barn === b.id).map((m) => medInfo(m, age));
      const earliest = Math.max(HARVEST_AGE, ...meds.filter((m) => m.wd > 0).map((m) => m.earliest));
      const dels = (scope.state.deliveries || []).filter((d) => d.barn === b.id && d.status === 'planned');
      const daysNoDel = siloLevel / dailyFeed;
      const daysWithDel = runout(siloLevel, dailyFeed, dels);
      const trucks = Math.ceil(finalKg / ASSUME.truckKg);
      const breed = BREEDS[b.breed] ? b.breed : 'ross308';
      const std = standardAt(breed, age);
      const wDelta = Math.round(weight - std.weight);
      const fcrDelta = std.fcr == null ? null : Math.round((fcr - std.fcr) * 1000) / 1000;
      const mortDelta = Math.round((mort - std.mort) * 10) / 10;
      const siloCap = b.silo ? b.silo[0] : 12000;
      return {
        id: b.id, farmer: b.farmer, place: b.place, phone: b.phone || '', live: !!b.live, xy: b.xy || [100, 100], m2: b.m2 || 1500, age, init: b.init, pop, dead, mort, fcr, weight, epef, temp, hum, nh3, co2,
        idealT: idealTemp(age), dead7, water7, feed7, wpts, dailyFeed, finalW, finalFcr, finalMort, finalEpef, finalKg, costPerKg,
        saving: (ASSUME.groupFcr - finalFcr) * finalKg * ASSUME.feedPrice, margin: ASSUME.sellPrice - costPerKg,
        silo: { cap: siloCap, level: Math.max(0, Math.round(siloLevel)), daily: dailyFeed, daysNoDel, daysWithDel, covered: daysWithDel > daysNoDel + 0.5 },
        energyDay: b.energy || 100, energyPer1000: Math.round(((b.energy || 100) / safePop) * 1000 * 10) / 10,
        harvest: { age: HARVEST_AGE, daysTo: Math.max(0, HARVEST_AGE - age), earliestAge: earliest, blocked: earliest > HARVEST_AGE, delay: earliest - HARVEST_AGE, trucks, nextPlacementIn: earliest - age + DOWNTIME, shrinkKg: Math.round(finalKg * ASSUME.shrinkPerHour * 10 / 100) },
        breed, breedName: BREED_NAME[breed], std: { weight: std.weight, fcr: std.fcr, mort: std.mort }, delta: { weight: wDelta, fcr: fcrDelta, mort: mortDelta },
        custom: !!b.custom,
      };
    }

    function buildAlerts(scope, barns) {
      const A = [];
      const state = scope.state;
      for (const b of barns) {
        const nm = b.id === 'pog' ? 'Θάλαμος #1 - Πωγώνι' : b.place + ' - ' + b.farmer;
        const add = (rule, sev, text, id) => A.push({ id: id || rule + ':' + b.id, rule, sev, barn: b.id, text: nm + ': ' + text,
          time: b.live && livePack(scope, b).today ? 'Μόλις τώρα' : TIMES[rule + ':' + b.id] || '06:40', ts: b.live && livePack(scope, b).today ? livePack(scope, b).today.ts : 0 });
        const lastDead = b.dead7[b.dead7.length - 1], avgDead = Math.round(mean(b.dead7.slice(0, -1)));
        const w = b.water7, drop = w.length > 1 ? 1 - w[w.length - 1] / w[w.length - 2] : 0;
        const dHi = lastDead > 35, wLo = drop > 0.15;
        if (dHi && wLo) add('enter', 'critical', 'Αύξηση θνησιμότητας (' + lastDead + ' νεκρά σήμερα έναντι μέσου όρου ' + avgDead + ') & πτώση κατανάλωσης νερού -' + Math.round(drop * 100) + '% - Πιθανός κίνδυνος εντερίτιδας');
        else if (dHi) add('dead', 'critical', 'Αύξηση θνησιμότητας (' + lastDead + ' νεκρά σήμερα έναντι μέσου όρου ' + avgDead + ') - Έλεγχος για νόσο');
        else if (wLo) add('water', 'critical', 'Πτώση κατανάλωσης νερού -' + Math.round(drop * 100) + '% - Έλεγχος ποτιστρών/υγείας');
        if (b.mort > 1.8) add('mort', 'critical', 'Σωρευτική θνησιμότητα ' + f(b.mort, 1) + '% (όριο 1,8%) - Άμεση επίσκεψη κτηνιάτρου');
        else if (b.mort > 1.3) add('mort', 'warning', 'Σωρευτική θνησιμότητα ' + f(b.mort, 1) + '% - Παρακολούθηση');
        if (b.age >= 14 && b.fcr > 1.8) add('fcr', 'critical', 'FCR ' + f(b.fcr, 2) + ' πολύ υψηλό - Έλεγχος ζωοτροφής & υγείας');
        else if (b.age >= 14 && b.fcr > 1.55) add('fcr', 'warning', 'FCR ' + f(b.fcr, 2) + ' πάνω από τον στόχο (1,55) - Έλεγχος ζωοτροφής');
        const [lo, hi] = b.idealT, dev = Math.max(lo - b.temp, b.temp - hi);
        if (dev > 3) add('temp', 'critical', 'Θερμοκρασία ' + f(b.temp, 1) + '°C εκτός ιδανικού (' + lo + '–' + hi + '°C)');
        else if (dev > 1.5) add('temp', 'warning', 'Θερμοκρασία ' + f(b.temp, 1) + '°C εκτός ιδανικού (' + lo + '–' + hi + '°C) - Πιθανή καταπόνηση');
        if (b.nh3 > 30) add('nh3', 'critical', 'Αμμωνία ' + b.nh3 + ' ppm (όριο 20 ppm) - Αερισμός/στρωμνή άμεσα');
        else if (b.nh3 > 20) add('nh3', 'warning', 'Αμμωνία ' + b.nh3 + ' ppm (όριο 20 ppm) - Ενίσχυση αερισμού, έλεγχος στρωμνής');
        if (b.hum > 75 || (b.hum < 40 && b.age > 7)) add('hum', 'warning', 'Υγρασία ' + b.hum + '% εκτός ορίων (40–75%)');
        if (b.co2 > 5000) add('co2', 'critical', 'CO₂ ' + b.co2 + ' ppm (όριο 3.000)'); else if (b.co2 > 3000) add('co2', 'warning', 'CO₂ ' + b.co2 + ' ppm (όριο 3.000 ppm)');
        const sd = b.silo.daysWithDel;
        if (sd < 1.5) add('silo', 'critical', 'Σιλό ζωοτροφής: επαρκεί για ' + f(sd, 1) + ' ημέρες - Έκτακτη παράδοση');
        else if (sd < 3) add('silo', 'warning', 'Σιλό ζωοτροφής: επαρκεί για ' + f(sd, 1) + ' ημέρες - Προγραμματίστε παράδοση');
        for (const m of (state.meds || []).filter((x) => x.barn === b.id).map((x) => medInfo(x, b.age))) {
          if (m.blocks) add('wd', 'critical', 'Περίοδος αναμονής (' + m.name + ') λήγει την ' + m.wdEnd + 'η ημέρα - η συγκομιδή (42η) μπλοκάρεται κατά ' + m.delay + ' ημέρες', 'wd:' + b.id + ':' + m.id);
        }
        for (const p of (state.problems || []).filter((x) => x.barn === b.id && !x.closed)) add('prob', 'warning', 'Αναφορά παραγωγού (' + p.cat + '): ' + p.text.slice(0, 80), 'prob:' + p.id);
      }
      return A.map((a) => ({ ...a, st: (state.alertState || {})[a.id] || 'open' }));
    }
    function vaxOf(scope, b) { return VAX.map((v, i) => ({ idx: i, name: v.name, day: v.day, inDays: v.day - b.age, done: v.day <= b.age ? true : !!(scope.state.vaxDone || {})[b.id + ':' + i] })); }
    function compliance(scope, b) {
      const meds = (scope.state.meds || []).filter((m) => m.barn === b.id).map((m) => medInfo(m, b.age));
      const vis = (scope.state.visits || []).filter((v) => v.barn === b.id);
      const pack = b.live ? livePack(scope, b) : null;
      return [
        { k: 'Βιβλίο φαρμάκων ενημερωμένο', ok: true },
        { k: 'Εμβολιασμοί καταγεγραμμένοι', ok: vaxOf(scope, b).filter((v) => v.inDays <= 0).every((v) => v.done) },
        { k: 'Επίσκεψη κτηνιάτρου (τελευταίες 30 ημέρες)', ok: vis.some((v) => v.status === 'done' && v.inDays > -30) },
        { k: 'Συγκομιδή εκτός περιόδου αναμονής', ok: !meds.some((m) => m.blocks) },
        { k: 'Ημερήσια θνησιμότητα καταγράφεται', ok: b.live ? !!(pack && pack.today) : true },
      ];
    }
    function snapshot(scope) {
      const barns = scope.barns().map((b) => calcBarn(scope, b));
      const alerts = buildAlerts(scope, barns);
      for (const b of barns) { const m = alerts.filter((a) => a.barn === b.id); b.status = m.some((a) => a.sev === 'critical') ? 'danger' : m.length ? 'warn' : 'ok'; }
      return { barns, alerts };
    }
    function liveBatch(b) {
      return { id: 'live-' + b.id, barn: b.id, place: b.place, farmer: b.farmer, season: 'Τρέχων κύκλος', breed: b.breed, breedName: b.breedName, active: true, age: b.age, placed: b.init, harvested: Math.round(b.init * (1 - b.finalMort / 100)), finalW: b.finalW, fcr: b.finalFcr, mort: Math.round(b.finalMort * 10) / 10, epef: b.finalEpef, costPerKg: Math.round(b.costPerKg * 1000) / 1000, finalKg: b.finalKg, note: 'Πρόβλεψη 42ης ημέρας' };
    }
    function closedBatch(x) {
      return { ...x, breedName: BREED_NAME[x.breed] || 'Ross 308', active: false, age: 42, note: 'Ολοκληρωμένος κύκλος' };
    }
    function erpOf(scope, barns) {
      const fee = ASSUME.growerFee;
      const line = (row) => ({
        id: row.id, barn: row.barn, place: row.place, farmer: row.farmer, season: row.season, breed: row.breedName,
        placed: row.placed, harvested: row.harvested, finalKg: row.finalKg, finalWeightG: row.finalW,
        fcr: row.fcr, mortalityPct: row.mort, epef: row.epef, costPerKg: row.costPerKg,
        growerFeePerKg: fee, settlementEur: round2(row.finalKg * fee),
        feedCostEur: round2(row.fcr * row.finalKg * ASSUME.feedPrice),
        chickCostEur: round2(row.placed * ASSUME.chickPrice),
        status: row.active ? 'πρόβλεψη' : 'ολοκληρωμένος',
      });
      const batches = barns.map(liveBatch).concat((scope.state.batches || []).map(closedBatch));
      const rawBarns = scope.barns();
      return {
        currency: 'EUR',
        settlements: batches.map(line),
        dispatches: (scope.state.feed && scope.state.feed.dispatches ? scope.state.feed.dispatches : []).map((d) => {
          const stock = (scope.state.feed.stock || []).find((s) => s.id === d.phase);
          const barn = rawBarns.find((x) => x.id === d.barn);
          return { id: d.id, date: d.date, barn: d.barn, place: barn ? barn.place : d.barn, farmer: barn ? barn.farmer : '', phase: d.phase, phaseName: stock ? stock.name : d.phase, tons: d.tons, costPerTon: d.costPerTon, amountEur: round2(d.tons * d.costPerTon), truck: d.truck, status: d.status };
        }),
        costing: batches.map(line),
      };
    }
    function mergeSeedBatches(scope) {
      if (!scope.demo) return;
      if (!Array.isArray(scope.state.batches)) scope.state.batches = [];
      const seed = {};
      BATCHES0.forEach((b) => { seed[b.id] = b; });
      scope.state.batches.forEach((b) => { if (seed[b.id] && !b.ended) b.ended = seed[b.id].ended; });
      const have = new Set(scope.state.batches.map((b) => b.id));
      BATCHES0.forEach((b) => { if (!have.has(b.id)) scope.state.batches.push({ ...b }); });
    }
    function marginOf(cost) { return Math.round((ASSUME.sellPrice - cost) * 1000) / 1000; }
    function flockView(row) {
      const cost = row.costPerKg;
      return { id: row.id, barn: row.barn, place: row.place, farmer: row.farmer, season: row.season, breed: row.breed, breedName: row.breedName || BREED_NAME[row.breed] || 'Ross 308', active: !!row.active, ended: row.ended || null, age: row.age || 42, placed: row.placed, harvested: row.harvested, weight: row.finalW, fcr: row.fcr, mort: row.mort, epef: row.epef, costPerKg: cost, margin: marginOf(cost), finalKg: row.finalKg, profit: Math.round(row.finalKg * marginOf(cost)), note: row.note || '' };
    }
    function synthFlocks(barn) {
      return FLOCK_SEASONS.slice(0, 6).map((season, i) => {
        const fcr = Math.round((1.7 - i * 0.015) * 100) / 100;
        const mort = Math.round((3.8 - i * 0.15) * 10) / 10;
        const weight = 2440 + i * 18;
        const harvested = Math.round(barn.init * (1 - mort / 100));
        const epef = Math.round(((100 - mort) * (weight / 1000)) / (42 * fcr) * 100);
        const costPerKg = Math.round((fcr * 0.42 + 0.74 / (weight / 1000) + 0.17) * 100) / 100;
        return flockView({ id: 'syn-' + barn.id + '-' + season[0], barn: barn.id, place: barn.place, farmer: barn.farmer, season: season[1], breed: barn.breed, active: false, ended: season[2], placed: barn.init, harvested, finalW: weight, fcr, mort, epef, costPerKg, finalKg: Math.round(harvested * weight / 1000), note: 'Ενδεικτικό ιστορικό εκκίνησης' });
      });
    }
    function dayStamp(date) { return date.toISOString().slice(0, 10); }
    function seriesFor(barns, days) {
      const dates = [];
      const group = { fcr: [], mort: [], weight: [], epef: [], cost: [], margin: [] };
      const byBarn = {};
      barns.forEach((b) => { byBarn[b.id] = { place: b.place, farmer: b.farmer, fcr: [], mort: [], weight: [], epef: [], cost: [], margin: [] }; });
      const today = new Date(); today.setHours(12, 0, 0, 0);
      for (let i = days - 1; i >= 0; i--) {
        const dt = new Date(today.getTime() - i * 86400000);
        dates.push(dayStamp(dt));
        const doy = Math.floor((dt - new Date(dt.getFullYear(), 0, 0)) / 86400000);
        const heat = Math.max(0, Math.sin(((doy - 110) / 365) * Math.PI * 2));
        const acc = { fcr: 0, mort: 0, weight: 0, epef: 0, cost: 0, margin: 0 };
        barns.forEach((b, bi) => {
          const wave = Math.sin((days - i) / 9 + bi) * 0.5 + Math.sin((days - i) / 23 + bi * 0.7) * 0.5;
          const yearsAgo = i / 365;
          const monthBand = Math.floor(i / 30);
          const weekBand = Math.floor(i / 7);
          const monthPulse = (((monthBand * 5 + bi) % 6) - 2.5) * 0.012;
          const weekPulse = (((weekBand * 3 + bi) % 5) - 2) * 0.008;
          const recent = i < 30 ? -0.03 : i < 60 ? 0.018 : 0;
          const fcr = Math.round((b.finalFcr + yearsAgo * 0.045 + monthPulse + weekPulse + recent + heat * 0.025 + wave * 0.01) * 1000) / 1000;
          const mort = Math.round((Math.max(0.4, b.finalMort + yearsAgo * 0.45 + (monthPulse + weekPulse + recent) * 16 + heat * 0.3 + wave * 0.08)) * 100) / 100;
          const weight = Math.round(b.finalW - yearsAgo * 50 - (monthPulse + weekPulse + recent) * 700 + wave * 12 - heat * 16);
          const epef = Math.round(((100 - mort) * (Math.max(weight, 1800) / 1000)) / (42 * fcr) * 100);
          const cost = Math.round((fcr * ASSUME.feedPrice + (ASSUME.chickPrice + ASSUME.otherPerBird) / (Math.max(weight, 1800) / 1000) + ASSUME.growerFee) * 1000) / 1000;
          const margin = marginOf(cost);
          const slot = byBarn[b.id];
          slot.fcr.push(fcr); slot.mort.push(mort); slot.weight.push(weight); slot.epef.push(epef); slot.cost.push(cost); slot.margin.push(margin);
          acc.fcr += fcr; acc.mort += mort; acc.weight += weight; acc.epef += epef; acc.cost += cost; acc.margin += margin;
        });
        const n = barns.length || 1;
        group.fcr.push(Math.round((acc.fcr / n) * 1000) / 1000);
        group.mort.push(Math.round((acc.mort / n) * 100) / 100);
        group.weight.push(Math.round(acc.weight / n));
        group.epef.push(Math.round(acc.epef / n));
        group.cost.push(Math.round((acc.cost / n) * 1000) / 1000);
        group.margin.push(Math.round((acc.margin / n) * 1000) / 1000);
      }
      return { dates, group, byBarn };
    }
    function analyticsOf(scope, barns, barnId) {
      mergeSeedBatches(scope);
      const scoped = barnId ? barns.filter((b) => b.id === barnId) : barns;
      const key = dayStamp(new Date()) + '|' + (barnId || '*') + '|' + scoped.map((b) => [b.id, b.finalFcr, b.finalMort, b.finalW, b.costPerKg].join(':')).join(',') + '|' + (scope.state.batches || []).map((x) => x.id).join(',');
      if (!scope._analytics) scope._analytics = {};
      if (scope._analytics[key]) return scope._analytics[key];
      let flocks = scoped.map(liveBatch).map(flockView).concat((scope.state.batches || []).filter((x) => !barnId || x.barn === barnId).map(closedBatch).map(flockView));
      let synthetic = false;
      scoped.forEach((b) => {
        const closed = flocks.filter((f) => f.barn === b.id && !f.active);
        if (closed.length < 4) { flocks = flocks.concat(synthFlocks(b)); synthetic = true; }
      });
      flocks.sort((a, b) => String(a.active ? '9999-99-99' : (a.ended || '0000')).localeCompare(String(b.active ? '9999-99-99' : (b.ended || '0000'))));
      const series = scoped.length ? seriesFor(scoped, 760) : { dates: [], group: { fcr: [], mort: [], weight: [], epef: [], cost: [], margin: [] }, byBarn: {} };
      const result = { asOf: series.dates[series.dates.length - 1] || dayStamp(new Date()), synthetic, flocks, dates: series.dates, group: series.group, byBarn: series.byBarn };
      scope._analytics[key] = result;
      return result;
    }
    function hq(scope) {
      const { barns, alerts } = snapshot(scope);
      const st = scope.state;
      if (!Array.isArray(st.batches)) st.batches = scope.demo ? freshDemo().batches : [];
      mergeSeedBatches(scope);
      if (!st.hatchery) st.hatchery = scope.demo ? freshDemo().hatchery : { houses: [], parents: [], placements: [] };
      if (!st.feed) st.feed = scope.demo ? freshDemo().feed : freshCompany(scope.code, scope.name).feed;
      const raw = scope.barns();
      return {
        updatedAt: st.updatedAt, today: scope.demo ? st.today : null, barns, alerts, assume: ASSUME,
        company: { code: scope.code, name: scope.name, demo: scope.demo },
        breeds: breedCatalog(), batches: barns.map(liveBatch).concat((st.batches || []).map(closedBatch)),
        hatchery: st.hatchery, feed: st.feed, erp: erpOf(scope, barns),
        meds: (st.meds || []).map((m) => { const b = raw.find((x) => x.id === m.barn); return { ...medInfo(m, b ? b.age : 24), barn: m.barn }; }),
        vax: Object.fromEntries(raw.map((b) => [b.id, vaxOf(scope, b)])), vaxList: VAX,
        visits: st.visits || [], deliveries: st.deliveries || [], costs: st.costs || [], events: (st.events || []).slice(0, 60), problems: st.problems || [],
        compliance: Object.fromEntries(barns.map((b) => [b.id, compliance(scope, raw.find((x) => x.id === b.id) || b)])),
        analytics: analyticsOf(scope, barns),
      };
    }
    function farmerBarn(scope, ses) {
      if (ses.demo || (ses.role === 'presenter' && scope.demo) || (ses.username === 'papadopoulos')) return scope.barns().find((x) => x.id === 'pog');
      if (ses.barnId) return findBarn(scope, ses.barnId);
      return null;
    }
    function farmer(scope, ses) {
      const raw = farmerBarn(scope, ses);
      if (!raw) return { updatedAt: scope.state.updatedAt, needsBarn: true, barn: null, company: { code: scope.code, name: scope.name, demo: scope.demo }, history: [], tasks: [], meds: [], vax: [], visits: [], deliveries: [], problems: [], alerts: [], breedCurve: BREEDS.ross308.map((d) => [d.day, d.weight]), analytics: { flocks: [], dates: [], group: { fcr: [], mort: [], weight: [], epef: [], cost: [], margin: [] }, byBarn: {} } };
      const { barns, alerts } = snapshot(scope);
      const b = barns.find((x) => x.id === raw.id);
      const pack = livePack(scope, raw);
      const t = pack.today; const prev = pack.entries[pack.entries.length - 1];
      const anomaly = !!t && !!prev && (t.dead > 35 || t.water < prev.water * 0.85);
      const breed = b ? b.breed : 'ross308';
      const tasksDone = raw.custom ? (raw.tasksDone || {}) : (scope.state.tasksDone || {});
      const hist = t ? [...pack.entries, { day: raw.age, ...t }] : pack.entries;
      return {
        updatedAt: scope.state.updatedAt, today: t, barn: b, anomaly, history: hist.slice(-7),
        company: { code: scope.code, name: scope.name, demo: scope.demo },
        breedCurve: (BREEDS[breed] || BREEDS.ross308).map((d) => [d.day, d.weight]),
        tasks: TASKS0.map((x) => ({ ...x, done: !!tasksDone[x.id] })),
        meds: (scope.state.meds || []).filter((m) => m.barn === raw.id).map((m) => medInfo(m, raw.age)),
        vax: vaxOf(scope, raw),
        visits: (scope.state.visits || []).filter((v) => v.barn === raw.id && v.status === 'planned'),
        deliveries: (scope.state.deliveries || []).filter((d) => d.barn === raw.id && d.status === 'planned'),
        problems: (scope.state.problems || []).filter((p) => p.barn === raw.id).slice(-5),
        alerts: alerts.filter((a) => a.barn === raw.id && a.st !== 'resolved'),
        analytics: analyticsOf(scope, barns, raw.id),
      };
    }

    function companyExists(code) { return code === DEMO_CODE || !!(db.companies[code] && !db.companies[code].demo); }
    function newCode() {
      const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      for (let n = 0; n < 20; n++) {
        let c = 'PG';
        for (let i = 0; i < 4; i++) c += abc[Math.floor(Math.random() * abc.length)];
        if (!companyExists(c) && !db.companies[c]) return c;
      }
      return 'PG' + uid().toUpperCase().slice(0, 6);
    }
    function makeBarn(input, farmerName, username) {
      const breed = input.breed === 'cobb500' ? 'cobb500' : 'ross308';
      const age = Math.max(1, Math.min(42, Math.round(Number(input.age) || 1)));
      const init = Math.max(100, Math.min(200000, Math.round(Number(input.init) || 10000)));
      const place = str(input.place, 40).trim() || 'Νέος θάλαμος';
      const farmer = str(input.farmer, 60).trim() || farmerName;
      return {
        id: 'b' + uid(), farmer, place, phone: str(input.phone, 30), age, init,
        silo: [Math.max(4000, Math.round(init * 0.6)), Math.max(2000, Math.round(init * 0.4))],
        energy: 100, xy: [80 + Math.floor(Math.random() * 80), 60 + Math.floor(Math.random() * 80)],
        m2: Math.max(200, Math.round(Number(input.m2) || Math.round(init / 12))),
        breed, live: true, custom: true, username: username || '', today: null, entries: [], tasksDone: {},
      };
    }
    function issueSession(user) {
      const token = randHex(24);
      db.sessions[token] = { role: user.role, name: user.name, ts: Date.now(), username: user.username, companyCode: user.companyCode, barnId: user.barnId || null, demo: !!user.demo };
      const keys = Object.keys(db.sessions); if (keys.length > 400) delete db.sessions[keys[0]];
      persist();
      return { token, role: user.role, name: user.name, companyCode: user.companyCode, companyName: user.companyName, demo: !!user.demo, barnId: user.barnId || null };
    }
    function publicUser(username, rec) {
      const company = db.companies[rec.companyCode] || { name: rec.companyCode };
      return { username, role: rec.role, name: rec.name, companyCode: rec.companyCode, companyName: company.name || rec.companyCode, barnId: rec.barnId || null, demo: false };
    }

    const ok = (body) => ({ status: 200, body });
    const fail = (status, error) => ({ status, body: { error } });

    async function handle(req) {
      const method = req.method || 'GET';
      const path = req.path || '';
      const body = req.body || {};
      const token = req.token || '';

      if (path === '/api/health' && method === 'GET') return ok({ ok: true, persist: opts.persist || 'disk' });

      if (path === '/api/login' && method === 'POST') {
        const username = str(body.username, 40).trim().toLowerCase();
        const demo = USERS[username];
        if (demo) {
          if (demo.password !== body.password) { await new Promise((r) => setTimeout(r, 250)); return fail(401, 'Λάθος όνομα χρήστη ή κωδικός.'); }
          return ok(issueSession({ username, role: demo.role, name: demo.name, companyCode: DEMO_CODE, companyName: 'Νιτσιάκος', demo: true, barnId: demo.role === 'farmer' ? 'pog' : null }));
        }
        const acc = db.accounts[username];
        if (!acc || acc.hash !== hashPw(String(body.password || ''), acc.salt)) { await new Promise((r) => setTimeout(r, 250)); return fail(401, 'Λάθος όνομα χρήστη ή κωδικός.'); }
        return ok(issueSession(publicUser(username, acc)));
      }

      if (path === '/api/register' && method === 'POST') {
        const name = str(body.name, 80).trim();
        const username = str(body.username, 40).trim().toLowerCase();
        const password = String(body.password || '');
        const role = body.role === 'farmer' ? 'farmer' : body.role === 'owner' ? 'owner' : '';
        let code = str(body.companyCode, 16).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (name.length < 2) return fail(400, 'Συμπληρώστε το ονοματεπώνυμο.');
        if (!/^[a-z0-9._-]{3,24}$/.test(username)) return fail(400, 'Το όνομα χρήστη θέλει 3–24 λατινικούς χαρακτήρες, αριθμούς ή . _ -');
        if (password.length < 6) return fail(400, 'Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες.');
        if (!role) return fail(400, 'Επιλέξτε ρόλο.');
        if (USERS[username] || db.accounts[username]) return fail(400, 'Το όνομα χρήστη χρησιμοποιείται ήδη.');
        if (role === 'farmer') {
          if (!code) return fail(400, 'Ο πτηνοτρόφος πρέπει να δηλώσει κωδικό εταιρείας.');
          if (!companyExists(code)) return fail(400, 'Δεν βρέθηκε εταιρεία με αυτόν τον κωδικό.');
        } else {
          if (code) {
            if (!/^[A-Z0-9]{3,16}$/.test(code)) return fail(400, 'Ο κωδικός εταιρείας θέλει 3–16 λατινικά κεφαλαία ή αριθμούς.');
            if (companyExists(code) || db.companies[code]) return fail(400, 'Ο κωδικός εταιρείας χρησιμοποιείται ήδη.');
          } else code = newCode();
          db.companies[code] = freshCompany(code, name);
        }
        const salt = randHex(8);
        const acc = { salt, hash: hashPw(password, salt), role, name, companyCode: code, barnId: null };
        if (role === 'farmer') {
          const barn = makeBarn({ farmer: name, place: 'Θάλαμος 1', age: 1, init: 10000, breed: 'ross308' }, name, username);
          acc.barnId = barn.id;
          if (code === DEMO_CODE) db.guestBarns.push(barn);
          else db.companies[code].barns.push(barn);
        }
        db.accounts[username] = acc;
        const companyName = (db.companies[code] && db.companies[code].name) || code;
        return ok({ ...issueSession({ username, role, name, companyCode: code, companyName, barnId: acc.barnId, demo: false }), companyCode: code });
      }

      const ses = db.sessions[token];
      if (!ses) return fail(401, 'Απαιτείται σύνδεση.');
      if (!ses.companyCode) { ses.companyCode = DEMO_CODE; ses.demo = true; ses.username = ses.role === 'owner' ? 'nitsiakos' : ses.role === 'farmer' ? 'papadopoulos' : 'parousiasi'; }
      const scope = scopeOf(ses);
      if (!scope) return fail(403, 'Η εταιρεία του λογαριασμού δεν βρέθηκε.');
      const need = (...roles) => roles.includes(ses.role);
      const bad = (m) => fail(400, m || 'Μη έγκυρο αίτημα.');
      const who = ses.name || (ses.role === 'owner' ? 'Νιτσιάκος' : ses.role === 'farmer' ? 'Γ. Παπαδόπουλος' : 'Παρουσίαση');
      const ev = (barn, type, text) => { const st = scope.state; if (!st.events) st.events = []; st.events.unshift({ ts: Date.now(), who, barn, type, text }); st.events = st.events.slice(0, 150); };
      const done = (extra) => { touchScope(scope); persist(); return ok({ ok: true, ...(extra || {}) }); };
      const FARM = ['farmer', 'presenter'], OWN = ['owner', 'presenter'];
      const ids = barnIds(scope);
      const demoFarmer = !!(ses.demo && (ses.role === 'farmer' || ses.role === 'presenter'));
      const myBarn = () => farmerBarn(scope, ses);

      if (path === '/api/logout' && method === 'POST') { delete db.sessions[token]; persist(); return ok({ ok: true }); }
      if (path === '/api/farmer' && method === 'GET') { if (!need(...FARM)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.'); return ok(farmer(scope, ses)); }
      if (path === '/api/hq' && method === 'GET') { if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.'); return ok(hq(scope)); }

      if (path === '/api/barn' && method === 'POST') {
        if (!need('owner', 'farmer', 'presenter')) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        if (ses.demo && ses.role === 'farmer') return fail(403, 'Ο λογαριασμός demo παραγωγού μένει στον θάλαμο Πωγωνίου.');
        const init = num(Number(body.init), 100, 200000), age = num(Number(body.age), 1, 42);
        if (!str(body.place, 40).trim() || init === null || age === null) return bad('Συμπληρώστε περιοχή, πτηνά και ηλικία.');
        const barn = makeBarn({ ...body, init, age }, ses.name, ses.username);
        if (ses.role === 'farmer') {
          const current = myBarn();
          if (current && current.custom) return bad('Έχετε ήδη θάλαμο σε αυτόν τον λογαριασμό.');
          barn.farmer = ses.name;
          if (db.accounts[ses.username]) db.accounts[ses.username].barnId = barn.id;
          ses.barnId = barn.id;
        }
        if (scope.demo) db.guestBarns.push(barn);
        else scope.state.barns.push(barn);
        ev(barn.id, 'Θάλαμος', 'Προστέθηκε θάλαμος ' + barn.place + ' · ' + barn.init + ' πτηνά');
        return done({ barn: { id: barn.id, place: barn.place } });
      }

      if (path === '/api/batch' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const barn = findBarn(scope, str(body.barn, 24));
        const placed = num(Number(body.placed), 100, 200000), harvested = num(Number(body.harvested), 0, 200000);
        const finalW = num(Number(body.finalW), 500, 5000), fcr = num(Number(body.fcr), 0.5, 4), mort = num(Number(body.mort), 0, 40), costPerKg = num(Number(body.costPerKg), 0.1, 5);
        if (!barn || placed === null || harvested === null || finalW === null || fcr === null || mort === null || costPerKg === null || !str(body.season, 40).trim()) return bad('Συμπληρώστε τα στοιχεία του κύκλου.');
        const finalKg = Math.round(harvested * finalW / 1000);
        const epef = Math.round(((100 - mort) * (finalW / 1000)) / (42 * fcr) * 100);
        const row = { id: 'bt' + uid(), barn: barn.id, place: barn.place, farmer: barn.farmer, season: str(body.season, 40).trim(), breed: barn.breed || 'ross308', placed, harvested, finalW, fcr, mort, epef, costPerKg, finalKg };
        if (!scope.state.batches) scope.state.batches = [];
        scope.state.batches.unshift(row);
        ev(barn.id, 'Κύκλος', 'Καταχωρήθηκε κύκλος ' + row.season + ' · ' + barn.place);
        return done({ batch: row });
      }

      if (path === '/api/entry' && method === 'POST') {
        if (!need(...FARM)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const raw = myBarn();
        if (!raw) return bad('Προσθέστε πρώτα θάλαμο.');
        const e = { dead: num(body.dead, 0, 20000), feed: num(body.feed, 0, 50000), water: num(body.water, 0, 200000), temp: num(body.temp, -10, 60), weight: num(body.weight, 100, 5000) };
        const hum = opt(body.hum, 0, 100), nh3 = opt(body.nh3, 0, 200);
        if (Object.values(e).some((v) => v === null) || hum === null || nh3 === null) return bad('Μη έγκυρες τιμές.');
        if (hum !== undefined) e.hum = hum; if (nh3 !== undefined) e.nh3 = nh3;
        e.note = str(body.note, 300); e.photo = str(body.photo, 120); e.ts = Date.now();
        if (demoFarmer || (raw.id === 'pog' && !raw.custom)) {
          scope.state.today = e;
          ['enter', 'dead', 'water', 'temp', 'nh3', 'silo'].forEach((k) => { delete scope.state.alertState[k + ':pog']; });
        } else {
          raw.today = e;
          if (!raw.entries) raw.entries = [];
        }
        ev(raw.id, 'Καταχώρηση', 'Ημερήσια καταχώρηση: ' + e.dead + ' νεκρά, νερό ' + e.water + ' L, τροφή ' + e.feed + ' kg, ' + e.temp + '°C, ' + e.weight + ' g');
        touchScope(scope); persist(); return ok({ ok: true, today: e });
      }

      if (path === '/api/med' && method === 'POST') {
        if (!need(...FARM)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const raw = myBarn(); if (!raw) return bad('Προσθέστε πρώτα θάλαμο.');
        const days = num(body.days, 1, 30), wd = num(body.wd, 0, 60);
        if (days === null || wd === null || !str(body.name, 60).trim() || !['antibiotic', 'coccid', 'vitamin', 'vaccine', 'other'].includes(body.kind)) return bad();
        const m = { id: 'm' + uid(), barn: raw.id, name: str(body.name, 60), kind: body.kind, startAge: raw.id === 'pog' && !raw.custom ? 24 : raw.age, days, wd, by: who };
        if (!scope.state.meds) scope.state.meds = [];
        scope.state.meds.push(m); const mi = medInfo(m, m.startAge);
        ev(raw.id, 'Φάρμακο', 'Καταγράφηκε αγωγή: ' + m.name + ' (' + days + ' ημ., αναμονή ' + wd + ' ημ.)' + (mi.blocks ? ' - ΜΠΛΟΚΑΡΕΤΑΙ η συγκομιδή' : ''));
        return done({ med: mi });
      }

      if (path === '/api/vax' && method === 'POST') {
        if (!need('farmer', 'owner', 'presenter')) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const barn = ses.role === 'farmer' ? ((myBarn() || {}).id || '') : str(body.barn, 24);
        const i = Number(body.idx);
        if (!ids.includes(barn) || !(i >= 0 && i < VAX.length)) return bad();
        if (!scope.state.vaxDone) scope.state.vaxDone = {};
        scope.state.vaxDone[barn + ':' + i] = true; ev(barn, 'Εμβόλιο', 'Ολοκληρώθηκε: ' + VAX[i].name); return done();
      }

      if (path === '/api/task' && method === 'POST') {
        if (!need(...FARM)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        if (!TASKS0.some((t) => t.id === body.id)) return bad();
        const raw = myBarn(); if (!raw) return bad();
        if (raw.custom) { if (!raw.tasksDone) raw.tasksDone = {}; raw.tasksDone[body.id] = !!body.done; }
        else { if (!scope.state.tasksDone) scope.state.tasksDone = {}; scope.state.tasksDone[body.id] = !!body.done; }
        return done();
      }

      if (path === '/api/problem' && method === 'POST') {
        if (!need(...FARM)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const raw = myBarn(); if (!raw) return bad('Προσθέστε πρώτα θάλαμο.');
        const text = str(body.text, 300).trim(); if (!text) return bad('Γράψτε μια περιγραφή.');
        const pr = { id: uid(), barn: raw.id, cat: str(body.cat, 30) || 'Άλλο', text, photo: str(body.photo, 120), ts: Date.now() };
        if (!scope.state.problems) scope.state.problems = [];
        scope.state.problems.push(pr); ev(raw.id, 'Αναφορά', pr.cat + ': ' + text.slice(0, 80)); return done({ problem: pr });
      }

      if (path === '/api/alert' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        if (typeof body.id !== 'string' || !['open', 'ack', 'resolved'].includes(body.state)) return bad();
        if (!scope.state.alertState) scope.state.alertState = {};
        scope.state.alertState[body.id] = body.state; ev(str(body.id, 40).split(':')[1] || '', 'Ειδοποίηση', (body.state === 'ack' ? 'Αναγνώριση' : body.state === 'resolved' ? 'Επίλυση' : 'Επαναφορά') + ': ' + str(body.id, 40));
        if (body.state === 'resolved' && body.id.startsWith('prob:')) { const pr = (scope.state.problems || []).find((x) => x.id === body.id.slice(5)); if (pr) pr.closed = true; }
        return done();
      }

      if (path === '/api/visit' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const inDays = num(body.inDays, 0, 60);
        if (!ids.includes(body.barn) || inDays === null) return bad();
        const v = { id: 'v' + uid(), barn: body.barn, inDays, time: str(body.time, 5) || '09:00', reason: str(body.reason, 100) || 'Επίσκεψη γεωπόνου/κτηνιάτρου', status: 'planned' };
        if (!scope.state.visits) scope.state.visits = [];
        scope.state.visits.push(v); ev(body.barn, 'Επίσκεψη', 'Προγραμματίστηκε επίσκεψη σε ' + inDays + ' ημ. (' + v.time + '): ' + v.reason); return done({ visit: v });
      }
      if (path === '/api/visit/status' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const v = (scope.state.visits || []).find((x) => x.id === body.id); if (!v || !['planned', 'done', 'cancelled'].includes(body.status)) return bad();
        v.status = body.status; if (body.status === 'done') v.inDays = Math.min(v.inDays, 0); ev(v.barn, 'Επίσκεψη', (body.status === 'done' ? 'Ολοκληρώθηκε' : 'Ακυρώθηκε') + ' επίσκεψη: ' + v.reason); return done();
      }
      if (path === '/api/delivery' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const inDays = num(body.inDays, 0, 30), tons = num(body.tons, 1, 40);
        if (!ids.includes(body.barn) || inDays === null || tons === null) return bad();
        const d = { id: 'd' + uid(), barn: body.barn, inDays, tons, status: 'planned' };
        if (!scope.state.deliveries) scope.state.deliveries = [];
        scope.state.deliveries.push(d); if (scope.state.alertState) delete scope.state.alertState['silo:' + body.barn];
        ev(body.barn, 'Παράδοση', 'Προγραμματίστηκε παράδοση ' + tons + ' τ. σε ' + inDays + ' ημ.'); return done({ delivery: d });
      }
      if (path === '/api/cost' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        const amount = num(body.amount, 0.01, 10000000);
        if (amount === null || !str(body.desc, 80).trim()) return bad();
        const c = { id: 'c' + uid(), cat: str(body.cat, 30) || 'Άλλα', desc: str(body.desc, 80), amount, date: new Date().toISOString().slice(0, 10) };
        if (!scope.state.costs) scope.state.costs = [];
        scope.state.costs.unshift(c); ev('', 'Έξοδο', 'Καταχωρήθηκε έξοδο: ' + c.cat + ' - ' + c.desc + ' (' + f(amount, 2) + ' €)'); return done({ cost: c });
      }
      if (path === '/api/cost/delete' && method === 'POST') { if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.'); scope.state.costs = (scope.state.costs || []).filter((c) => c.id !== body.id); return done(); }
      if (path === '/api/feed/dispatch' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        if (!scope.state.feed) scope.state.feed = scope.demo ? freshDemo().feed : freshCompany(scope.code, scope.name).feed;
        const tons = num(body.tons, 0.1, 40), phase = str(body.phase, 20);
        const stock = (scope.state.feed.stock || []).find((s) => s.id === phase);
        if (!ids.includes(body.barn) || tons === null || !stock) return bad();
        if (stock.tons + 1e-9 < tons) return bad('Ανεπαρκές απόθεμα στην αποθήκη.');
        stock.tons = Math.round((stock.tons - tons) * 10) / 10;
        const d = { id: 'fd' + uid(), date: new Date().toISOString().slice(0, 10), barn: body.barn, phase, tons, costPerTon: stock.costPerTon, truck: str(body.truck, 12) || 'Φ-01', status: 'planned' };
        scope.state.feed.dispatches.unshift(d);
        ev(body.barn, 'Ζωοτροφή', 'Δελτίο αποστολής ' + stock.name + ' · ' + tons + ' τ.');
        return done({ dispatch: d, stock });
      }
      if (path === '/api/reset' && method === 'POST') {
        if (!need(...OWN)) return fail(403, 'Δεν επιτρέπεται για τον ρόλο σας.');
        if (!scope.demo) {
          const keep = { code: scope.code, name: scope.name, demo: false, barns: scope.state.barns || [] };
          db.companies[scope.code] = { ...freshCompany(scope.code, scope.name), barns: keep.barns.map((b) => ({ ...b, today: null, entries: [], tasksDone: {} })) };
          persist(); return ok({ ok: true });
        }
        const sessions = db.sessions, accounts = db.accounts, companies = db.companies, guestBarns = db.guestBarns;
        const next = freshDemo();
        Object.keys(next).forEach((k) => { db[k] = next[k]; });
        db.sessions = sessions; db.accounts = accounts; db.companies = companies; db.guestBarns = guestBarns;
        db.updatedAt = Date.now(); persist(); return ok({ ok: true });
      }
      return fail(404, 'Άγνωστο αίτημα.');
    }

    return { handle, snapshotDb: () => db };
  }

  return { createApi, DEMO_CODE, USERS };
});
