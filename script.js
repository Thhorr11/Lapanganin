const bookingBody = document.getElementById('booking-body');
const chipButtons = document.querySelectorAll('[data-range]');
const occupancyList = document.getElementById('occupancy-list');
const activityList = document.getElementById('activity-list');
const periodSelect = document.getElementById('period-select');
const refreshOccupancyButton = document.querySelector('[data-action="refresh-occupancy"]');

const bookings = [
  {
    team: 'Garuda FC',
    sport: 'Futsal',
    venue: 'Arena Utama',
    range: 'today',
    time: '07:00 - 08:30',
    status: 'Terkonfirmasi',
    total: 'Rp 720.000',
  },
  {
    team: 'Srikandi Putri',
    sport: 'Basket',
    venue: 'Galaxy Basket',
    range: 'today',
    time: '09:00 - 10:30',
    status: 'Check-in',
    total: 'Rp 950.000',
  },
  {
    team: 'Komunitas Smash',
    sport: 'Badminton',
    venue: 'Satria Badminton',
    range: 'today',
    time: '12:30 - 14:00',
    status: 'Menunggu Pembayaran',
    total: 'Rp 360.000',
  },
  {
    team: 'Morning Runner',
    sport: 'Futsal',
    venue: 'Bimasakti Futsal',
    range: 'tomorrow',
    time: '07:30 - 09:00',
    status: 'Terkonfirmasi',
    total: 'Rp 680.000',
  },
  {
    team: 'Padel Lovers',
    sport: 'Padel',
    venue: 'Astro Padel Court',
    range: 'tomorrow',
    time: '10:00 - 11:30',
    status: 'Terkonfirmasi',
    total: 'Rp 850.000',
  },
  {
    team: 'Volley Mania',
    sport: 'Voli',
    venue: 'Nusa Volley Hall',
    range: 'tomorrow',
    time: '19:00 - 21:00',
    status: 'Menunggu Pembayaran',
    total: 'Rp 540.000',
  },
  {
    team: 'Eagle Squad',
    sport: 'Futsal',
    venue: 'Arena Utama',
    range: 'week',
    time: 'Rabu, 15.00 - 16.30',
    status: 'Terkonfirmasi',
    total: 'Rp 720.000',
  },
  {
    team: 'Thunder Hoops',
    sport: 'Basket',
    venue: 'Galaxy Basket',
    range: 'week',
    time: 'Kamis, 18.30 - 20.00',
    status: 'Terkonfirmasi',
    total: 'Rp 1.150.000',
  },
  {
    team: 'Angkasa Smash',
    sport: 'Badminton',
    venue: 'Satria Badminton',
    range: 'week',
    time: 'Sabtu, 09.00 - 11.00',
    status: 'Check-in',
    total: 'Rp 420.000',
  },
  {
    team: 'Sunday League',
    sport: 'Futsal',
    venue: 'Bimasakti Futsal',
    range: 'week',
    time: 'Minggu, 14.00 - 16.00',
    status: 'Terkonfirmasi',
    total: 'Rp 780.000',
  },
];

const occupancyData = [
  { name: 'Arena Utama - Lapangan 1', percentage: 92, trend: 'high' },
  { name: 'Bimasakti Futsal - Court A', percentage: 86, trend: 'high' },
  { name: 'Satria Badminton - Court 2', percentage: 71, trend: 'medium' },
  { name: 'Galaxy Basket - Hall', percentage: 64, trend: 'medium' },
  { name: 'Astro Padel - Indoor', percentage: 48, trend: 'low' },
];

const occupancyAlternate = [
  { name: 'Arena Utama - Lapangan 2', percentage: 74, trend: 'medium' },
  { name: 'Bimasakti Futsal - Court B', percentage: 69, trend: 'medium' },
  { name: 'Nusa Volley Hall', percentage: 53, trend: 'low' },
  { name: 'Galaxy Basket - Training', percentage: 47, trend: 'low' },
  { name: 'Astro Padel - Outdoor', percentage: 38, trend: 'low' },
];

const activities = [
  {
    icon: '✅',
    title: 'Pembayaran terverifikasi',
    description: 'Booking #INV-8736 oleh Garuda FC telah selesai dibayar.',
    time: '2 menit lalu',
  },
  {
    icon: '💬',
    title: 'Ulasan baru',
    description: 'Aditia memberi rating 5 bintang untuk Galaxy Basket.',
    time: '18 menit lalu',
  },
  {
    icon: '⚠️',
    title: 'Perlu konfirmasi',
    description: 'Booking Sunday League menunggu pelunasan DP.',
    time: '43 menit lalu',
  },
  {
    icon: '📤',
    title: 'Laporan terkirim',
    description: 'Ringkasan revenue mingguan dikirim ke email owner.',
    time: '1 jam lalu',
  },
  {
    icon: '🆕',
    title: 'Venue baru ditambahkan',
    description: 'Astro Padel Indoor kini tersedia untuk jadwal malam.',
    time: 'Kemarin',
  },
];

function createBookingRow(booking) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${booking.time}</td>
    <td>${booking.team}</td>
    <td>${booking.sport}</td>
    <td>${booking.venue}</td>
    <td>${renderStatusBadge(booking.status)}</td>
    <td>${booking.total}</td>
  `;
  return tr;
}

function renderStatusBadge(status) {
  const statusMap = {
    Terkonfirmasi: 'success',
    'Menunggu Pembayaran': 'warning',
    Checkin: 'success',
    'Check-in': 'success',
  };
  const variant = statusMap[status] || 'neutral';
  return `<span class="badge ${variant}">${status}</span>`;
}

function renderBookings(range = 'today') {
  const filtered = bookings.filter((item) => item.range === range);
  bookingBody.innerHTML = '';
  filtered.forEach((item) => bookingBody.appendChild(createBookingRow(item)));
}

function renderOccupancy(list) {
  occupancyList.innerHTML = '';
  list.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'occupancy-item';
    li.innerHTML = `
      <div class="occupancy-info">
        <p class="occupancy-name">${item.name}</p>
        <div class="progress"><span class="value-${item.trend}" style="width: ${item.percentage}%"></span></div>
      </div>
      <span class="occupancy-percentage">${item.percentage}%</span>
    `;
    occupancyList.appendChild(li);
  });
}

function renderActivities() {
  activityList.innerHTML = '';
  activities.forEach((activity) => {
    const li = document.createElement('li');
    li.className = 'activity-item';
    li.innerHTML = `
      <span class="activity-icon">${activity.icon}</span>
      <div class="activity-meta">
        <strong>${activity.title}</strong>
        <span>${activity.description}</span>
      </div>
      <span class="activity-time">${activity.time}</span>
    `;
    activityList.appendChild(li);
  });
}

function updateRevenue(period) {
  const amounts = {
    mtd: [23.4, 19.6, 15.1, 11.3],
    last: [18.2, 15.4, 12.8, 9.7],
  };
  const labels = ['Arena Utama', 'Bimasakti Futsal', 'Satria Badminton', 'Galaxy Basket'];

  document.querySelectorAll('.bar').forEach((bar, index) => {
    const value = amounts[period][index];
    const width = Math.min(100, Math.round((value / Math.max(...amounts[period])) * 100));
    bar.querySelector('.bar-value').style.width = `${width}%`;
    bar.querySelector('.bar-amount').textContent = `Rp ${value.toFixed(1)} Jt`;
    bar.dataset.field = labels[index];
  });
}

function handleRangeClick(event) {
  chipButtons.forEach((button) => button.classList.remove('active'));
  event.currentTarget.classList.add('active');
  const range = event.currentTarget.getAttribute('data-range');
  renderBookings(range);
}

chipButtons.forEach((button) => button.addEventListener('click', handleRangeClick));
periodSelect.addEventListener('change', (event) => updateRevenue(event.target.value));
refreshOccupancyButton.addEventListener('click', () => {
  const currentFirstItem = occupancyList.firstElementChild?.querySelector('.occupancy-name')?.textContent;
  if (currentFirstItem === occupancyData[0].name) {
    renderOccupancy(occupancyAlternate);
  } else {
    renderOccupancy(occupancyData);
  }
});

document.querySelector('[data-action="mark-read"]').addEventListener('click', () => {
  activityList.classList.add('activity-list--muted');
  setTimeout(() => activityList.classList.remove('activity-list--muted'), 1200);
});

renderBookings('today');
renderOccupancy(occupancyData);
renderActivities();
updateRevenue('mtd');
