import { animate, stagger } from '/animejs/index.js';

const form = document.querySelector('#userForm');
const responseBox = document.querySelector('#responseBox');
const submitButton = document.querySelector('#submitButton');
const activityRows = document.querySelector('#activityRows');
const chartLine = document.querySelector('#chartLine');
const chartLineSecondary = document.querySelector('#chartLineSecondary');
const chartArea = document.querySelector('#chartArea');
const chartPoints = document.querySelector('#chartPoints');
const chartLabels = document.querySelector('#chartLabels');
const chartTotal = document.querySelector('#chartTotal');
const navCount = document.querySelector('#navCount');
const periods = {
  week: {
    labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    users: [48, 69, 61, 104, 91, 145, 172],
    active: [31, 49, 42, 75, 66, 103, 119],
    total: '+128',
  },
  month: {
    labels: ['1-4', '5-8', '9-12', '13-16', '17-20', '21-24', '25-30'],
    users: [68, 87, 79, 116, 108, 151, 181],
    active: [41, 58, 52, 83, 77, 108, 127],
    total: '+412',
  },
  year: {
    labels: ['Jan', 'Mar', 'Mei', 'Jul', 'Agu', 'Okt', 'Des'],
    users: [63, 83, 102, 93, 128, 147, 177],
    active: [35, 55, 68, 64, 86, 109, 125],
    total: '+1.284',
  },
};

const formatNumber = (value) => new Intl.NumberFormat('id-ID').format(value);

function makeCurve(values) {
  const points = values.map((value, index) => ({
    x: (700 / (values.length - 1)) * index,
    y: 190 - (value / 200) * 180,
  }));
  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const point = points[index];
    const middleX = (previous.x + point.x) / 2;
    const middleY = (previous.y + point.y) / 2;
    path += ` Q ${middleX} ${middleY} ${point.x} ${point.y}`;
  }

  return { path, points };
}

function updateChart(period) {
  const data = periods[period];
  const users = makeCurve(data.users);
  const active = makeCurve(data.active);
  chartLine.setAttribute('d', users.path);
  chartLineSecondary.setAttribute('d', active.path);
  chartArea.setAttribute('d', `${users.path} L 700 190 L 0 190 Z`);
  chartPoints.replaceChildren(...users.points.map((point, index) => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', point.x);
    circle.setAttribute('cy', point.y);
    circle.setAttribute('r', index === users.points.length - 1 ? '5' : '4');
    return circle;
  }));
  chartLabels.replaceChildren(...data.labels.map((label) => {
    const span = document.createElement('span');
    span.textContent = label;
    return span;
  }));
  chartTotal.textContent = data.total;
  document.querySelector('#growthChart').setAttribute(
    'aria-label',
    `Grafik pertumbuhan pengguna, periode ${period === 'week' ? 'tujuh hari' : period === 'month' ? 'tiga puluh hari' : 'dua belas bulan'}`,
  );
  animate([chartLine, chartLineSecondary], {
    strokeDashoffset: [700, 0],
    opacity: [0.35, 1],
    duration: 750,
    ease: 'outCubic',
  });
  animate(chartArea, { opacity: [0, 1], duration: 550, ease: 'outQuad' });
  animate(chartPoints.querySelectorAll('circle'), {
    scale: [0.5, 1],
    opacity: [0, 1],
    delay: stagger(45),
    duration: 420,
    ease: 'outBack',
  });
}

function addActivity(user) {
  const emptyRow = activityRows.querySelector('.empty-row');
  if (emptyRow) emptyRow.remove();

  const row = document.createElement('tr');
  const nameCell = document.createElement('td');
  const userInfo = document.createElement('div');
  const avatar = document.createElement('div');
  const userDetails = document.createElement('div');
  const name = document.createElement('strong');
  const email = document.createElement('span');
  const emailCell = document.createElement('td');
  const ageCell = document.createElement('td');
  const statusCell = document.createElement('td');
  const status = document.createElement('span');
  const colors = ['#f2e7fb', '#e4f4ec', '#e5eefc', '#fff0e5', '#fde9ec'];
  const colorIndex = activityRows.querySelectorAll('tr').length % colors.length;

  userInfo.className = 'user-cell';
  avatar.className = 'avatar';
  avatar.style.background = colors[colorIndex];
  avatar.style.color = '#7062b6';
  avatar.textContent = user.name.trim().charAt(0).toUpperCase();
  userDetails.append(name, email);
  name.textContent = user.name;
  email.textContent = user.email;
  avatar.setAttribute('aria-hidden', 'true');
  userInfo.append(avatar, userDetails);
  nameCell.append(userInfo);
  emailCell.textContent = user.email;
  ageCell.textContent = user.age === undefined ? '—' : `${user.age} tahun`;
  status.className = 'status-pill';
  status.textContent = 'Baru bergabung';
  statusCell.append(status);
  row.append(nameCell, emailCell, ageCell, statusCell);
  activityRows.prepend(row);
  animate(row, { opacity: [0, 1], y: [10, 0], duration: 400, ease: 'outCubic' });
  navCount.textContent = String(activityRows.querySelectorAll('tr').length);
}

const now = new Date();
document.querySelector('#todayLabel').textContent = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(now);

animate('.metric-card', {
  opacity: [0, 1],
  y: [14, 0],
  delay: stagger(75, { start: 100 }),
  duration: 550,
  ease: 'outCubic',
});
animate('.panel', {
  opacity: [0, 1],
  y: [12, 0],
  delay: stagger(80, { start: 160 }),
  duration: 560,
  ease: 'outCubic',
});
animate('.counter', {
  innerHTML: (target) => Number(target.dataset.value),
  round: 1,
  delay: stagger(70, { start: 170 }),
  duration: 1150,
  ease: 'outExpo',
  onUpdate: (animation) => {
    animation.targets.forEach((target) => {
      target.textContent = formatNumber(Number(target.innerHTML));
    });
  },
});
animate('.donut-segment', {
  strokeDashoffset: (target) => Number(target.getAttribute('stroke-dashoffset')),
  strokeDasharray: (target) => target.getAttribute('stroke-dasharray'),
  delay: stagger(120, { start: 350 }),
  duration: 900,
  ease: 'outCubic',
});
updateChart('week');

document.querySelectorAll('.period-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('active')) return;
    document.querySelectorAll('.period-button').forEach((periodButton) => {
      const selected = periodButton === button;
      periodButton.classList.toggle('active', selected);
      periodButton.setAttribute('aria-pressed', String(selected));
    });
    updateChart(button.dataset.period);
  });
});

document.querySelector('#age').addEventListener('input', (event) => {
  const input = event.currentTarget;
  input.value = input.value.replace(/\D/g, '').slice(0, 3);
  if (input.value && Number(input.value) > 100) input.value = '100';
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  responseBox.className = 'form-message';
  responseBox.textContent = '';
  if (!form.reportValidity()) return;

  const payload = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
  };
  const ageValue = form.elements.age.value;
  if (ageValue !== '') payload.age = Number(ageValue);

  submitButton.disabled = true;
  submitButton.querySelector('span').textContent = 'Menyimpan...';

  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Pengguna belum bisa disimpan.');
    }

    addActivity(result.data);
    responseBox.className = 'form-message visible success';
    responseBox.textContent = `${result.data.name} berhasil ditambahkan ke aktivitas terbaru.`;
    form.reset();
  } catch (error) {
    responseBox.className = 'form-message visible error';
    responseBox.textContent = error.message || 'Gagal terhubung ke server. Coba lagi.';
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector('span').textContent = 'Simpan pengguna';
  }
});

const sidebar = document.querySelector('#sidebar');
const backdrop = document.querySelector('#mobileBackdrop');
const menuToggle = document.querySelector('#menuToggle');

function closeMobileMenu() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('visible');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.setAttribute('aria-expanded', 'false');
menuToggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  backdrop.classList.toggle('visible', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});
backdrop.addEventListener('click', closeMobileMenu);
sidebar.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 650px)').matches) closeMobileMenu();
  });
});
