const STORAGE_KEY = 'surya_julian_portfolio';

const DEFAULT_DATA = {
  english: [
    { id:'eng-1', badge:'BAHASA INGGRIS • 01', category:'EN', type:'photo', title:'Tugas Bahasa Inggris 1', subtitle:'introduction', src:'image/intro.jpg' },
    { id:'eng-2', badge:'BAHASA INGGRIS • 02', category:'EN', type:'photo', title:'Tugas Bahasa Inggris 2', subtitle:'daily Activity', src:'image/daily .jpg' },
    { id:'eng-3', badge:'BAHASA INGGRIS • 03', category:'EN', type:'video', title:'Tugas Bahasa Inggris 3', subtitle:'calling by wa', src:'https://drive.google.com/file/d/1BresagktDe3CWwMdMmgIwlE3Z8cvlDeF/preview' },
    { id:'eng-4', badge:'BAHASA INGGRIS • 04', category:'EN', type:'video', title:'Tugas Bahasa Inggris 4', subtitle:'daily actyvity in the house', src:'https://drive.google.com/file/d/1TOASeTD7scIqjwVRa9wMGUlf2dCv3uuD/view?usp=drivesdk' },
    { id:'eng-5', badge:'BAHASA INGGRIS • 05', category:'EN', type:'video', title:'Tugas Bahasa Inggris 5', subtitle:'iklane', src:'https://drive.google.com/file/d/1gLRJ-W-KFerRZRydN_6OTvQaM_t0c5Me/view?usp=drive_link' },
    { id:'eng-6', badge:'BAHASA INGGRIS • 06', category:'EN', type:'photo', title:'Tugas Bahasa Inggris 6', subtitle:'Poster', src:'image/poster.png' },
    { id:'eng-7', badge:'BAHASA INGGRIS • 07', category:'EN', type:'video', title:'Tugas Bahasa Inggris 7', subtitle:'podcast', src:'https://drive.google.com/file/d/1i_cWuKYFVel5m2MjURq4_Zn12GlZyHmP/view' },
    { id:'eng-8', badge:'BAHASA INGGRIS • 08', category:'EN', type:'video', title:'Tugas Bahasa Inggris 8', subtitle:'role play', src:'https://drive.google.com/file/d/1T3aBufCNuJwkLyrpTedG8s1YiOcBJorD/view?usp=drivesdk' }
  ],
  it: [
    { id:'it-1', badge:'PROYEK IT • 01', category:'IT', type:'photo', title:'Proyek IT 1', subtitle:'sertifikat', src:'image/sertifikat.png' },
    { id:'it-2', badge:'PROYEK IT • 02', category:'IT', type:'photo', title:'Proyek IT 2', subtitle:'js', src:'image/js.png' },
    { id:'it-3', badge:'PROYEK IT • 03', category:'IT', type:'photo', title:'Proyek IT 3', subtitle:'react', src:'image/react.png' },
    { id:'it-4', badge:'PROYEK IT • 04', category:'IT', type:'photo', title:'Proyek IT 4', subtitle:'tugas akhir', src:'image/tugasakhir.jpg' }
  ],
  tasmi: [
    { id:'tasmi-1', badge:"TASMI AL-QUR'AN • JUZ 28", category:'DEEN', type:'video', title:'Setoran Hafalan Juz 28', subtitle:"Dokumentasi Tasmi Al-Qur'an Juz 28 Surya Julian", src:'https://drive.google.com/file/d/1MG_6fVqkXYH0Yau2B_mAe-hKALR5Wabr/view?usp=drivesdk' }
  ],
  activities: [
    { id:'act-1', badge:'KEGIATAN • 01', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'al-hufaz', src:'image/al hufaz.jpg' },
    { id:'act-2', badge:'KEGIATAN • 02', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'panti asuhan', src:'image/panti asuhan.jpg' },
    { id:'act-3', badge:'KEGIATAN • 03', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'heroes spark', src:'image/kemah.jpg' },
    { id:'act-4', badge:'KEGIATAN • 04', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'angkatan 4', src:'image/angkatan 4.jpg' },
    { id:'act-5', badge:'KEGIATAN • 05', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'formal', src:'image/gen 4.jpg' },
    { id:'act-6', badge:'KEGIATAN • 06', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'idul adha', src:'image/khalaqah.jpg' },
    { id:'act-7', badge:'KEGIATAN • 07', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'buka puasa', src:'image/buka puasa.png' },
    { id:'act-8', badge:'KEGIATAN • 08', category:'Mandiri', type:'photo', title:'Kegiatan', subtitle:'muhadharah', src:'image/kajian.png' }
  ]
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.english) {
      const merge = (defaults, savedItems, key) => defaults.map(item => {
        const savedItem = Array.isArray(savedItems) ? savedItems.find(candidate => candidate.id === item.id) : null;
        return savedItem ? { ...item, ...savedItem, category:item.category } : item;
      });
      return {
        english: merge(DEFAULT_DATA.english, saved.english),
        it: merge(DEFAULT_DATA.it, saved.it),
        tasmi: merge(DEFAULT_DATA.tasmi, saved.tasmi),
        activities: merge(DEFAULT_DATA.activities, saved.activities)
      };
    }
  } catch (_) {}
  return structuredClone(DEFAULT_DATA);
}

let state = loadState();
let projectItems = [...state.english, ...state.it, ...state.tasmi, ...state.activities];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function escapeAttr(value) { return escapeHtml(value); }

function getYoutubeEmbedUrl(url) {
  const match = String(url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function getGoogleDriveEmbedUrl(url) {
  if (!url || !url.includes('drive.google.com')) return null;
  const match = String(url).match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  return match ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
}

function renderProjects() {
  const groups = [
    { listId: 'englishProjectList', items: state.english },
    { listId: 'itProjectList', items: state.it },
    { listId: 'tasmiProjectList', items: state.tasmi },
    { listId: 'activitiesProjectList', items: state.activities }
  ];

  groups.forEach(group => {
    document.getElementById(group.listId).innerHTML = group.items.map(item => {
      const thumb = item.type === 'photo' && item.src
        ? `<img src="${escapeAttr(item.src)}" alt="">`
        : `<div class="thumb-empty"></div>`;
      return `<div class="project-paper" data-id="${escapeAttr(item.id)}" tabindex="0">
        ${thumb}
        <div class="project-paper-title">${escapeHtml(item.title)}<span>${escapeHtml(item.subtitle || '')}</span></div>
        <span class="project-paper-arrow">↗</span>
      </div>`;
    }).join('');
  });

  document.querySelectorAll('.project-paper').forEach(row => {
    const open = () => openPreview(projectItems.find(item => item.id === row.dataset.id));
    row.addEventListener('click', open);
    row.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') open(); });
  });
  setupProjectDraggable();
}

function openPreview(item) {
  if (!item) return;
  document.getElementById('previewBadge').textContent = item.badge;
  document.getElementById('previewTitle').textContent = item.title;
  document.getElementById('previewSubtitle').textContent = item.subtitle || '';
  const media = document.getElementById('previewMedia');
  if (!item.src) {
    media.innerHTML = '<p class="contact-note">Media belum tersedia.</p>';
  } else if (item.type === 'photo') {
    media.innerHTML = `<img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.title)}">`;
  } else {
    const youtube = getYoutubeEmbedUrl(item.src);
    const drive = getGoogleDriveEmbedUrl(item.src);
    if (youtube) media.innerHTML = `<iframe src="${escapeAttr(youtube)}" title="${escapeAttr(item.title)}" allowfullscreen></iframe>`;
    else if (drive) media.innerHTML = `<iframe src="${escapeAttr(drive)}" title="${escapeAttr(item.title)}" allowfullscreen></iframe>`;
    else media.innerHTML = `<video src="${escapeAttr(item.src)}" controls></video>`;
  }
  document.getElementById('previewDialog').showModal();
}

document.getElementById('closePreview').addEventListener('click', () => document.getElementById('previewDialog').close());

const mobileQuery = window.matchMedia('(max-width: 767px)');
const cards = [...document.querySelectorAll('.draggable')];
const baseRotations = new Map(cards.map(card => [card, parseFloat(getComputedStyle(card).transform === 'none' ? 0 : /matrix/.test(getComputedStyle(card).transform) ? 0 : 0)]));
const cardPositions = {
  identityCard: [-1.5, 0],
  aboutCard: [.8, 0],
  englishProjectsCard: [-.6, 0],
  itProjectsCard: [.7, 0],
  tasmiProjectsCard: [-.8, 0],
  activitiesProjectsCard: [.5, 0],
  knowledgeCard: [1.4, 0],
  contactCard: [-1, 0]
};

let draggableInstances = [];
function setupDraggable() {
  draggableInstances.forEach(instance => instance.kill());
  draggableInstances = [];
  if (mobileQuery.matches || !window.Draggable) return;

  cards.forEach(card => {
    const baseRotation = cardPositions[card.id]?.[0] || 0;
    gsap.set(card, { rotation: baseRotation });
    const drag = Draggable.create(card, {
      type:'x,y',
      edgeResistance:.7,
      onPress() {
        if (sketchActive) return;
        gsap.set(card, { zIndex:100 });
        gsap.to(card, { scale:1.03, boxShadow:'0 18px 38px rgba(50,45,38,.22)', duration:.18 });
      },
      onDragStart() {
        if (sketchActive) { drag[0]?.disable(); return; }
        gsap.to(card, { scale:1.03, duration:.18 });
      },
      onDrag() {
        const velocity = gsap.getProperty(card, 'x') - (drag[0]._lastX ?? gsap.getProperty(card, 'x'));
        drag[0]._lastX = gsap.getProperty(card, 'x');
        gsap.set(card, { rotation: baseRotation + Math.max(-4, Math.min(4, velocity * .08)) });
        updateConnectors();
      },
      onDragEnd() {
        gsap.set(card, { zIndex:2 });
        gsap.to(card, { scale:1, rotation:baseRotation, boxShadow:'0 8px 24px rgba(50,45,38,.09)', duration:.35, ease:'elastic.out(1,.5)', onUpdate:updateConnectors });
        updateConnectors();
      },
      onThrowUpdate:updateConnectors
    });
    draggableInstances.push(drag[0]);
  });
}

let projectDraggables = [];
function setupProjectDraggable() {
  projectDraggables.forEach(instance => instance.kill());
  projectDraggables = [];
  if (mobileQuery.matches || !window.Draggable) return;
  document.querySelectorAll('.project-paper').forEach((card,index) => {
    gsap.set(card, { rotation:(index % 2 ? 1 : -1) * ((index % 3) + .5) });
    const drag = Draggable.create(card, {
      type:'x,y',
      onPress() { gsap.set(card, { zIndex:20 }); gsap.to(card,{scale:1.035,duration:.15}); },
      onDrag() { gsap.set(card,{rotation:Math.max(-3,Math.min(3,this.deltaX*.08))}); },
      onRelease() { gsap.to(card,{scale:1,duration:.25,ease:'power2.out'}); }
    });
    projectDraggables.push(drag[0]);
  });
}

function cardCenter(card) {
  const rect = card.getBoundingRect ? card.getBoundingRect() : card.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function updateConnectors() {
  if (mobileQuery.matches) return;
  const svg = document.getElementById('connectors');
  const svgRect = svg.getBoundingClientRect();
  const identity = cardCenter(document.getElementById('identityCard'));
  const targets = [
    ['connectorIdentityAbout','aboutCard'],
    ['connectorIdentityProjects','englishProjectsCard'],
    ['connectorIdentityKnowledge','knowledgeCard'],
    ['connectorIdentityContact','contactCard']
  ];
  targets.forEach(([pathId, cardId]) => {
    const target = cardCenter(document.getElementById(cardId));
    const sx = identity.x - svgRect.left;
    const sy = identity.y - svgRect.top;
    const tx = target.x - svgRect.left;
    const ty = target.y - svgRect.top;
    const bend = (tx - sx) * .45;
    document.getElementById(pathId).setAttribute('d', `M ${sx} ${sy} C ${sx+bend} ${sy}, ${tx-bend} ${ty}, ${tx} ${ty}`);
  });
}

const originalLayout = new Map();
function captureLayout() {
  cards.forEach(card => originalLayout.set(card, { x:gsap.getProperty(card,'x') || 0, y:gsap.getProperty(card,'y') || 0 }));
}

function resetLayout() {
  cards.forEach(card => {
    const base = cardPositions[card.id]?.[0] || 0;
    gsap.to(card, { x:0, y:0, rotation:base, scale:1, zIndex:2, boxShadow:'0 8px 24px rgba(50,45,38,.09)', duration:.7, ease:'power3.inOut', onUpdate:updateConnectors });
  });
  document.querySelectorAll('.dropped-note').forEach(note => gsap.to(note,{ opacity:0, y:-30, scale:.9, duration:.25, onComplete(){ note.remove(); }}));
  document.querySelectorAll('.connector').forEach(path => path.style.display = '');
  document.getElementById('recoverCards').hidden = true;
  setTimeout(updateConnectors, 750);
}

document.getElementById('resetLayout').addEventListener('click', resetLayout);

const droppedNoteTemplates = [
  ['FIELD NOTE / 01','remember to archive'],
  ['FIELD NOTE / 02','new work in progress'],
  ['ARCHIVE CLIP','EN · IT · DEEN'],
  ['DESK MEMO','keep creating'],
  ['PROJECT / 04','selected works']
];
let droppedNoteIndex = 0;

function makeDroppedNote(x, y) {
  const container = document.getElementById('deskDroppedItems');
  if (!container) return;
  const template = droppedNoteTemplates[droppedNoteIndex % droppedNoteTemplates.length];
  droppedNoteIndex++;
  const note = document.createElement('div');
  note.className = 'dropped-note';
  note.innerHTML = `<span>${template[0]}</span><strong>${template[1]}</strong>`;
  note.style.left = `${Math.max(8, Math.min(x - 75, container.clientWidth - 158))}px`;
  note.style.top = `${Math.max(8, y - 46)}px`;
  note.style.transform = `rotate(${((droppedNoteIndex % 5) - 2) * 1.8}deg)`;
  container.appendChild(note);

  gsap.fromTo(note, { y:-260, opacity:0, rotation:'+=8' }, {
    y:0,
    opacity:1,
    duration:.72,
    ease:'bounce.out',
    onComplete() {
      if (!mobileQuery.matches && window.Draggable) {
        Draggable.create(note,{ type:'x,y', onPress(){ gsap.set(note,{zIndex:30}); }, onRelease(){ gsap.set(note,{zIndex:3}); } });
      }
    }
  });
}

const deskCanvas = document.getElementById('deskCanvas');
deskCanvas?.addEventListener('pointerdown', event => {
  if (sketchActive || event.target.closest('.paper-card, .hud, dialog')) return;
  if (event.target.closest('.dropped-note')) return;
  const rect = deskCanvas.getBoundingClientRect();
  makeDroppedNote(event.clientX - rect.left, event.clientY - rect.top);
});

document.getElementById('dropNote')?.addEventListener('click', () => {
  const rect = deskCanvas.getBoundingClientRect();
  makeDroppedNote(rect.width * (.35 + (droppedNoteIndex % 3) * .16), rect.height * (.18 + (droppedNoteIndex % 4) * .08));
});

const inkCanvas = document.getElementById('inkCanvas');
const inkCtx = inkCanvas.getContext('2d');
let sketchActive = false;
let drawing = false;

function resizeInkCanvas() {
  const rect = inkCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  inkCanvas.width = rect.width * dpr;
  inkCanvas.height = rect.height * dpr;
  inkCtx.setTransform(dpr,0,0,dpr,0,0);
  inkCtx.strokeStyle = 'rgba(24,24,27,.45)';
  inkCtx.lineWidth = 1.5;
  inkCtx.lineCap = 'round';
  inkCtx.lineJoin = 'round';
}

function canvasPoint(event) {
  const rect = inkCanvas.getBoundingClientRect();
  return { x:event.clientX - rect.left, y:event.clientY - rect.top };
}

inkCanvas.addEventListener('pointerdown', event => {
  if (!sketchActive) return;
  drawing = true;
  const point = canvasPoint(event);
  inkCtx.beginPath();
  inkCtx.moveTo(point.x, point.y);
});
inkCanvas.addEventListener('pointermove', event => {
  if (!drawing || !sketchActive) return;
  const point = canvasPoint(event);
  inkCtx.lineTo(point.x, point.y);
  inkCtx.stroke();
});
window.addEventListener('pointerup', () => { drawing = false; });

document.getElementById('sketchMode').addEventListener('click', event => {
  sketchActive = !sketchActive;
  inkCanvas.classList.toggle('active', sketchActive);
  event.currentTarget.classList.toggle('active', sketchActive);
  draggableInstances.forEach(instance => sketchActive ? instance.disable() : instance.enable());
});
document.getElementById('clearInk').addEventListener('click', () => inkCtx.clearRect(0,0,inkCanvas.width,inkCanvas.height));

let pinClicks = 0;
let pinTimer;
document.querySelectorAll('.pin').forEach(pin => pin.addEventListener('click', event => {
  event.stopPropagation();
  pinClicks++;
  clearTimeout(pinTimer);
  pinTimer = setTimeout(() => { pinClicks = 0; }, 1600);
  if (pinClicks >= 3) {
    pinClicks = 0;
    gravityDrop();
  }
}));

function gravityDrop() {
  document.querySelectorAll('.connector').forEach(path => path.style.display = 'none');
  cards.forEach((card,index) => {
    const floor = window.innerHeight - card.offsetHeight - 20;
    const currentTop = card.getBoundingClientRect().top;
    const drop = Math.max(20, floor - currentTop);
    gsap.to(card, { y:`+=${drop}`, rotation:0, duration:.65 + index*.08, ease:'bounce.out' });
  });
  document.getElementById('recoverCards').hidden = false;
}

document.getElementById('recoverCards').addEventListener('click', resetLayout);

document.addEventListener('keydown', event => {
  if (event.key.toLowerCase() === 'l') document.body.classList.toggle('lamp-mode');
  if (event.key === 'Escape') document.body.classList.remove('lamp-mode');
});
document.addEventListener('pointermove', event => {
  if (!document.body.classList.contains('lamp-mode')) return;
  gsap.to(document.body, { '--lamp-x':`${event.clientX}px`, '--lamp-y':`${event.clientY}px`, duration:.22, ease:'power2.out' });
});

function showToast(text) {
  const toast = document.getElementById('toast');
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1400);
}

document.getElementById('copyEmail').addEventListener('click', async event => {
  const email = 'suryajulia123@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
  } catch (_) {
    const input = document.createElement('textarea');
    input.value = email;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  event.currentTarget.textContent = 'Copied!';
  showToast('Copied!');
  setTimeout(() => { event.currentTarget.textContent = 'Salin email'; }, 1400);
});

function updateClock() {
  document.getElementById('clock').textContent = new Intl.DateTimeFormat('id-ID', {hour:'2-digit',minute:'2-digit'}).format(new Date());
  updateWatch();
}

function updateWatch() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const hourHand = document.getElementById('watchHour');
  const minuteHand = document.getElementById('watchMinute');
  const secondHand = document.getElementById('watchSecond');
  const digital = document.getElementById('watchDigital');
  if (hourHand) hourHand.style.transform = `translateX(-50%) rotate(${(hours % 12) * 30 + minutes * .5}deg)`;
  if (minuteHand) minuteHand.style.transform = `translateX(-50%) rotate(${minutes * 6 + seconds * .1}deg)`;
  if (secondHand) secondHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
  if (digital) digital.textContent = new Intl.DateTimeFormat('id-ID', { hour:'2-digit', minute:'2-digit' }).format(now);
}

function finishLoadingScreen() {
  const loader = document.getElementById('loadingScreen');
  const bar = document.getElementById('loadingProgressBar');
  const percent = document.getElementById('loadingPercent');
  if (!loader || loader.classList.contains('is-hidden')) return;

  bar.style.width = '100%';
  percent.textContent = '100%';

  window.setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
  }, 220);
}

function initializeLoadingScreen() {
  const bar = document.getElementById('loadingProgressBar');
  const percent = document.getElementById('loadingPercent');
  const status = document.getElementById('loadingStatus');
  const detail = document.getElementById('loadingDetail');
  const clock = document.getElementById('loadingClock');
  if (!bar || !percent) return;

  const updateLoadingClock = () => {
    if (clock) clock.textContent = new Intl.DateTimeFormat('id-ID', { hour:'2-digit', minute:'2-digit' }).format(new Date());
  };
  updateLoadingClock();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const minimumTime = reduceMotion ? 180 : 850;
  const startedAt = performance.now();
  let progress = 0;

  const progressTimer = window.setInterval(() => {
    progress = Math.min(progress + (progress < 70 ? 7 : 3), 92);
    bar.style.width = `${progress}%`;
    percent.textContent = `${String(progress).padStart(2, '0')}%`;
    if (progress < 35) {
      if (status) status.textContent = 'Memuat identitas';
      if (detail) detail.textContent = 'Menyiapkan ruang kerja';
    } else if (progress < 70) {
      if (status) status.textContent = 'Mengatur arsip';
      if (detail) detail.textContent = 'Memuat kartu & dokumentasi';
    } else {
      if (status) status.textContent = 'Hampir siap';
      if (detail) detail.textContent = 'Merapikan tata letak';
    }
  }, 110);

  const complete = () => {
    window.clearInterval(progressTimer);
    const elapsed = performance.now() - startedAt;
    if (status) status.textContent = 'Siap';
    if (detail) detail.textContent = 'Portofolio siap dibuka';
    window.setTimeout(finishLoadingScreen, Math.max(0, minimumTime - elapsed));
  };

  if (document.readyState === 'complete') complete();
  else window.addEventListener('load', complete, { once: true });
}

renderProjects();
updateClock();
setInterval(updateClock, 1000);
initializeLoadingScreen();
setupDraggable();
resizeInkCanvas();
captureLayout();
requestAnimationFrame(updateConnectors);
window.addEventListener('resize', () => {
  setupDraggable();
  setupProjectDraggable();
  resizeInkCanvas();
  requestAnimationFrame(updateConnectors);
});
mobileQuery.addEventListener?.('change', () => { setupDraggable(); setupProjectDraggable(); requestAnimationFrame(updateConnectors); });
