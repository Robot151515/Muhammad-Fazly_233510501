export const courses = [
  {
    id: 'IF-401',
    name: 'Pemrograman Mobile',
    sks: 3,
    lecturer: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'IF-312',
    name: 'Basis Data Lanjut',
    sks: 3,
    lecturer: 'Dr. Sari Dewi',
  },
  {
    id: 'IF-405',
    name: 'Kecerdasan Buatan',
    sks: 3,
    lecturer: 'Dr. Rizal Hakim',
  },
  {
    id: 'IF-308',
    name: 'Jaringan Komputer',
    sks: 2,
    lecturer: 'Dr. Putri Indah',
  },
  {
    id: 'IF-402',
    name: 'Rekayasa Perangkat Lunak',
    sks: 3,
    lecturer: 'Dr. Hendra Putra',
  }
];

export const meetings = [
  { id: 'm1', courseName: 'Pemrograman Mobile', meetingNumber: 1, topic: 'Pengenalan React Native', date: '4 Sep 2025' },
  { id: 'm2', courseName: 'Basis Data Lanjut', meetingNumber: 1, topic: 'Review SQL Dasar', date: '5 Sep 2025' },
  { id: 'm3', courseName: 'Kecerdasan Buatan', meetingNumber: 1, topic: 'Intro AI & Machine Learning', date: '6 Sep 2025' },
  { id: 'm4', courseName: 'Pemrograman Mobile', meetingNumber: 2, topic: 'Komponen & Props', date: '11 Sep 2025' },
  { id: 'm5', courseName: 'Jaringan Komputer', meetingNumber: 1, topic: 'OSI Layer', date: '12 Sep 2025' },
  { id: 'm6', courseName: 'Rekayasa Perangkat Lunak', meetingNumber: 1, topic: 'SDLC', date: '13 Sep 2025' },
  { id: 'm7', courseName: 'Pemrograman Mobile', meetingNumber: 3, topic: 'State & Lifecycle', date: '18 Sep 2025' },
  { id: 'm8', courseName: 'Basis Data Lanjut', meetingNumber: 2, topic: 'Normalisasi', date: '19 Sep 2025' },
  { id: 'm9', courseName: 'Kecerdasan Buatan', meetingNumber: 2, topic: 'Search Algorithms', date: '20 Sep 2025' },
  { id: 'm10', courseName: 'Jaringan Komputer', meetingNumber: 2, topic: 'TCP/IP', date: '26 Sep 2025' },
];

export const schedules = [
  {
    title: 'Senin',
    data: [
      { id: 's1', courseName: 'Pemrograman Mobile', room: 'Ruang A201', time: '08.00 - 10.30' },
      { id: 's2', courseName: 'Kecerdasan Buatan', room: 'Ruang B102', time: '13.00 - 15.30' },
    ]
  },
  {
    title: 'Selasa',
    data: [
      { id: 's3', courseName: 'Basis Data Lanjut', room: 'Ruang C301', time: '09.00 - 11.30' },
      { id: 's4', courseName: 'Jaringan Komputer', room: 'Lab Jaringan', time: '13.00 - 14.40' },
    ]
  },
  {
    title: 'Rabu',
    data: [
      { id: 's5', courseName: 'Rekayasa Perangkat Lunak', room: 'Ruang A301', time: '10.00 - 12.30' },
    ]
  }
];
