/* ==========================================================================
   PUBLIC STICKY NOTES GUESTBOOK ENGINE (js/guestbook.js)
   - Supports Supabase REST API (Zero external SDK — lightweight for Vercel!)
   - Automatic Local Preview Fallback (localStorage) before Supabase is linked
   - XSS-safe escaping, Honeypot anti-bot, Character limits & Rate cooldown
   ========================================================================== */

/**
 * KONFIGURASI SUPABASE (GRATIS):
 * Isi SUPABASE_URL dan SUPABASE_ANON_KEY dari Project Settings -> API di Supabase Anda.
 * Selama keduanya masih kosong (''), papan pesan otomatis berjalan dalam Mode Preview Lokal
 * (tersimpan di browser menggunakan localStorage) sehingga bisa langsung dicoba sekarang!
 */
const GUESTBOOK_CONFIG = {
    SUPABASE_URL: 'https://kygzxqrmchnlzlomyvvv.supabase.co',      // Contoh: 'https://xyzcompany.supabase.co'
    SUPABASE_ANON_KEY: 'sb_publishable_45DKE2Th_zTxLIaAni1ISQ_-lqKajE-', // Contoh: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
    TABLE_NAME: 'guestbook',
    MAX_NOTES_DISPLAY: 12,
    COOLDOWN_MS: 15000
};

const ALLOWED_COLORS = ['canary', 'sage', 'sky', 'rose', 'amber', 'kraft'];
const ROTATIONS = ['-2.2deg', '1.8deg', '-1.4deg', '2.3deg', '-1.9deg', '1.5deg'];

const STARTER_LOCAL_NOTES = [
    {
        id: 'seed-1',
        sender_name: 'Anonim',
        message: 'Keren banget konsep papan detektif sama benang merahnya! Semangat kuliahnya di PENS!',
        note_color: 'canary',
        created_at: '2026-12-03T10:15:00Z'
    },
    {
        id: 'seed-2',
        sender_name: 'Rizky — Robotics Enthusiast',
        message: 'Project EROS & DC Motor PID-nya mantap. Sukses terus riset embedded-nya bro!',
        note_color: 'sage',
        created_at: '2026-12-03T14:30:00Z'
    },
    {
        id: 'seed-3',
        sender_name: 'Teman Belajar Nihongo',
        message: '一緒に日本語の勉強頑張りましょう！ Semoga lancar persiapan JLPT-nya!',
        note_color: 'rose',
        created_at: '2026-12-04T01:20:00Z'
    }
];

const LOCAL_STORAGE_KEY = 'zelcy_portfolio_guestbook_v1';
const COOLDOWN_STORAGE_KEY = 'zelcy_portfolio_gb_last_post';

let selectedColor = 'canary';

function isSupabaseConfigured() {
    return (
        GUESTBOOK_CONFIG.SUPABASE_URL.trim().startsWith('https://') &&
        GUESTBOOK_CONFIG.SUPABASE_ANON_KEY.trim().length > 20
    );
}

function sanitizeColor(color) {
    return ALLOWED_COLORS.includes(color) ? color : 'canary';
}

function formatNoteDate(isoString) {
    try {
        const d = new Date(isoString);
        if (Number.isNaN(d.getTime())) return 'Baru saja';
        return d.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    } catch {
        return 'Baru saja';
    }
}

// ==========================================================================
// 1. DATA LAYER (SUPABASE REST API + LOCAL FALLBACK)
// ==========================================================================
async function fetchGuestbookNotes() {
    if (isSupabaseConfigured()) {
        const baseUrl = GUESTBOOK_CONFIG.SUPABASE_URL.replace(/\/+$/, '');
        const endpoint = `${baseUrl}/rest/v1/${GUESTBOOK_CONFIG.TABLE_NAME}?select=id,sender_name,message,note_color,created_at&order=created_at.desc&limit=${GUESTBOOK_CONFIG.MAX_NOTES_DISPLAY}`;

        const res = await fetch(endpoint, {
            method: 'GET',
            headers: {
                apikey: GUESTBOOK_CONFIG.SUPABASE_ANON_KEY,
                Authorization: `Bearer ${GUESTBOOK_CONFIG.SUPABASE_ANON_KEY}`
            }
        });

        if (!res.ok) {
            throw new Error(`Gagal memuat pesan (${res.status})`);
        }
        return await res.json();
    }

    // Local Preview Mode fallback
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(STARTER_LOCAL_NOTES));
            return STARTER_LOCAL_NOTES;
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.slice(0, GUESTBOOK_CONFIG.MAX_NOTES_DISPLAY) : STARTER_LOCAL_NOTES;
    } catch {
        return STARTER_LOCAL_NOTES;
    }
}

async function insertGuestbookNote({ senderName, message, noteColor }) {
    const payload = {
        sender_name: senderName || 'Anonim',
        message,
        note_color: sanitizeColor(noteColor)
    };

    if (isSupabaseConfigured()) {
        const baseUrl = GUESTBOOK_CONFIG.SUPABASE_URL.replace(/\/+$/, '');
        const endpoint = `${baseUrl}/rest/v1/${GUESTBOOK_CONFIG.TABLE_NAME}`;

        const res = await fetch(endpoint, {
            method: 'POST',
            headers: {
                apikey: GUESTBOOK_CONFIG.SUPABASE_ANON_KEY,
                Authorization: `Bearer ${GUESTBOOK_CONFIG.SUPABASE_ANON_KEY}`,
                'Content-Type': 'application/json',
                Prefer: 'return=representation'
            },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            throw new Error(`Gagal mengirim pesan (${res.status})`);
        }
        const inserted = await res.json();
        return inserted[0] || { ...payload, created_at: new Date().toISOString() };
    }

    // Local Preview Mode insert
    const newEntry = {
        id: `local-${Date.now()}`,
        ...payload,
        created_at: new Date().toISOString()
    };

    try {
        const existing = await fetchGuestbookNotes();
        const updated = [newEntry, ...existing].slice(0, GUESTBOOK_CONFIG.MAX_NOTES_DISPLAY);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
        // Ignore storage quota errors
    }

    return newEntry;
}

// ==========================================================================
// 2. SAFE DOM RENDERING & RED STRING CONNECTION
// ==========================================================================
function createStickyNoteElement(note, index, animateIn = false) {
    const color = sanitizeColor(note.note_color);
    const rot = ROTATIONS[index % ROTATIONS.length];

    const article = document.createElement('article');
    article.className = `sticky-note note-${color}${animateIn ? ' guestbook-note-enter' : ''}`;
    article.style.setProperty('--rot', rot);

    // Pushpin (Connected to dynamic SVG red strings!)
    const pin = document.createElement('span');
    const pinColor = index % 2 === 0 ? 'pushpin-red' : 'pushpin-yellow';
    pin.className = `pushpin ${pinColor} gb-note-pin left-1/2 -translate-x-1/2 top-1`;
    pin.id = `pin-gb-item-${index}`;

    const sheet = document.createElement('div');
    sheet.className = 'sticky-note-sheet flex flex-col justify-between min-h-[125px] sm:min-h-[142px]';

    // Top metadata (Date)
    const meta = document.createElement('div');
    meta.className = 'flex items-center justify-between text-[9.5px] text-stone-700/80 border-b border-stone-800/15 pb-1 mb-2';
    const tagSpan = document.createElement('span');
    tagSpan.textContent = `MSG #${String(index + 1).padStart(2, '0')}`;
    const dateSpan = document.createElement('span');
    dateSpan.textContent = formatNoteDate(note.created_at);
    meta.append(tagSpan, dateSpan);

    // Message Body (100% XSS-safe via textContent)
    const msgP = document.createElement('p');
    msgP.className = 'font-note text-[14px] text-stone-900 leading-snug break-words my-1';
    msgP.textContent = note.message || '';

    // Sender Footer
    const senderDiv = document.createElement('div');
    senderDiv.className = 'pt-2 mt-2 border-t border-dashed border-stone-800/20 text-right';
    const senderSpan = document.createElement('span');
    senderSpan.className = 'font-hand text-[18px] font-bold text-red-950';
    senderSpan.textContent = `— ${note.sender_name || 'Anonim'}`;
    senderDiv.appendChild(senderSpan);

    // Bottom-right corner fold
    const fold = document.createElement('span');
    fold.className = 'sticky-corner-fold';
    fold.setAttribute('aria-hidden', 'true');

    const topWrap = document.createElement('div');
    topWrap.append(meta, msgP);

    sheet.append(topWrap, senderDiv, fold);
    article.append(pin, sheet);

    // Keep SVG red strings synced during hover lift animation
    article.addEventListener('pointerenter', () => {
        if (typeof animateStringSync === 'function') animateStringSync(300);
    });
    article.addEventListener('pointerleave', () => {
        if (typeof animateStringSync === 'function') animateStringSync(300);
    });

    return article;
}

function renderGuestbookWall(notes, highlightFirst = false) {
    const wall = document.getElementById('guestbook-wall');
    if (!wall) return;

    wall.innerHTML = '';

    notes.forEach((note, idx) => {
        const el = createStickyNoteElement(note, idx, highlightFirst && idx === 0);
        wall.appendChild(el);
    });

    // Rebuild dynamic red strings so visitor sticky notes are connected by red yarn!
    if (typeof initRedStrings === 'function') {
        requestAnimationFrame(() => initRedStrings());
    }
}

function showFeedback(text, isError = false) {
    const fb = document.getElementById('gb-feedback');
    if (!fb) return;
    fb.textContent = text;
    fb.className = isError
        ? 'block text-[11.5px] font-semibold py-1.5 px-2.5 rounded-sm bg-red-900/15 text-red-900 border border-red-900/30'
        : 'block text-[11.5px] font-semibold py-1.5 px-2.5 rounded-sm bg-emerald-900/15 text-emerald-950 border border-emerald-900/30';
}

// ==========================================================================
// 3. INITIALIZE FORM & WALL
// ==========================================================================
async function initGuestbook() {
    const badge = document.getElementById('guestbook-mode-badge');
    const form = document.getElementById('guestbook-form');
    const nameInput = document.getElementById('gb-name');
    const msgInput = document.getElementById('gb-message');
    const charCount = document.getElementById('gb-char-count');
    const hpInput = document.getElementById('gb-website-hp');
    const submitBtn = document.getElementById('gb-submit-btn');
    const colorPicker = document.getElementById('gb-color-picker');

    if (badge) {
        badge.textContent = isSupabaseConfigured()
            ? 'LIVE // PUBLIC SUPABASE WALL'
            : 'PREVIEW MODE // LOCAL STORAGE (SIAP KONEK SUPABASE)';
    }

    // Live character counter
    msgInput?.addEventListener('input', () => {
        if (charCount) {
            charCount.textContent = `${msgInput.value.length} / 160`;
        }
    });

    // Sticky Note Color Picker
    colorPicker?.querySelectorAll('.color-swatch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedColor = sanitizeColor(btn.dataset.color);
            colorPicker.querySelectorAll('.color-swatch-btn').forEach(b => {
                b.classList.toggle('is-selected', b === btn);
            });
        });
    });

    // Initial Load
    let currentNotes = [];
    try {
        currentNotes = await fetchGuestbookNotes();
        renderGuestbookWall(currentNotes, false);
    } catch {
        currentNotes = STARTER_LOCAL_NOTES;
        renderGuestbookWall(currentNotes, false);
    }

    // Form Submit Handler
    form?.addEventListener('submit', async e => {
        e.preventDefault();

        // Honeypot check against automated bots
        if (hpInput && hpInput.value.trim() !== '') return;

        const message = (msgInput?.value || '').trim();
        const senderName = (nameInput?.value || '').trim().slice(0, 32) || 'Anonim';

        if (!message) {
            showFeedback('Tulis isi pesan terlebih dahulu sebelum menempel catatan.', true);
            return;
        }

        if (message.length > 160) {
            showFeedback('Pesan maksimal 160 karakter agar muat di sticky note.', true);
            return;
        }

        // Anti-spam cooldown check
        const lastPost = Number(localStorage.getItem(COOLDOWN_STORAGE_KEY) || '0');
        const elapsed = Date.now() - lastPost;
        if (elapsed < GUESTBOOK_CONFIG.COOLDOWN_MS) {
            const waitSec = Math.ceil((GUESTBOOK_CONFIG.COOLDOWN_MS - elapsed) / 1000);
            showFeedback(`Tunggu ${waitSec} detik sebelum menempel catatan baru ya.`, true);
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Menempelkan...';
        }

        try {
            const created = await insertGuestbookNote({
                senderName,
                message,
                noteColor: selectedColor
            });

            localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
            currentNotes = [created, ...currentNotes].slice(0, GUESTBOOK_CONFIG.MAX_NOTES_DISPLAY);
            renderGuestbookWall(currentNotes, true);

            if (msgInput) msgInput.value = '';
            if (charCount) charCount.textContent = '0/160';
            showFeedback('Catatan berhasil ditempel!');
        } catch (err) {
            showFeedback(err.message || 'Terjadi kendala saat menempelkan pesan.', true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = '📌 Tempel Catatan';
            }
        }
    });
}

let guestbookStarted = false;

function startGuestbookWhenVisible() {
    if (guestbookStarted) return;
    guestbookStarted = true;
    initGuestbook();
}

document.addEventListener('DOMContentLoaded', () => {
    const guestbook = document.getElementById('guestbook');
    if (!guestbook) return;

    // Guestbook is far below the fold. Delay its network request and DOM work
    // until the visitor is actually approaching that section.
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            startGuestbookWhenVisible();
        }, { rootMargin: '600px 0px' });
        observer.observe(guestbook);
    } else {
        startGuestbookWhenVisible();
    }
});
