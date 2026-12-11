import { browser } from '$app/environment';

const STORAGE_KEY = 'cpns_meme_mode';

export type MemeMood = 'home' | 'tkp' | 'tiu' | 'twk' | 'ragu' | 'panik' | 'lulus' | 'belum_lulus';

export interface MemeItem {
  id: string;
  src: string;
  caption: string;
  isGif: boolean;
  position?: string;
}

const MEME_POOL: Record<MemeMood, MemeItem[]> = {
  home: [
    {
      id: 'home-1',
      src: '/memes/typing-cat.gif',
      caption: 'BISMILLAH 2027 PAKAI SERAGAM KORPRI',
      isGif: true
    },
    {
      id: 'home-2',
      src: '/memes/typing-kermit.gif',
      caption: 'PEJUANG NIP MODE SERIUS: AKTIF',
      isGif: true
    },
    {
      id: 'home-3',
      src: '/memes/lulus-cheers.gif',
      caption: 'VISUALISASI DULU PAS PENGUMUMAN BKN',
      isGif: true
    }
  ],
  twk: [
    {
      id: 'twk-1',
      src: '/memes/two-buttons.jpg',
      caption: 'SILA 2 APA SILA 5 NIH?!',
      isGif: false,
      position: 'center 82%'
    },
    {
      id: 'twk-2',
      src: '/memes/harold.jpg',
      caption: 'KIRAIN HAFALAN TANGGAL, TERNYATA FULL HOTS',
      isGif: false,
      position: 'center 85%'
    },
    {
      id: 'twk-3',
      src: '/memes/typing-kermit.gif',
      caption: 'MODE NASIONALIS & ANTI-KORUPSI',
      isGif: true
    }
  ],
  tiu: [
    {
      id: 'tiu-1',
      src: '/memes/math-lady.gif',
      caption: 'OTAK KETEMU DERET & PERBANDINGAN TIU',
      isGif: true
    },
    {
      id: 'tiu-2',
      src: '/memes/this-is-fine.gif',
      caption: 'SEMUA A ADALAH B, SEBAGIAN C BUKAN A...',
      isGif: true
    },
    {
      id: 'tiu-3',
      src: '/memes/typing-cat.gif',
      caption: 'KEBUT YANG GAMPANG, SKIP YANG PANJANG',
      isGif: true
    }
  ],
  tkp: [
    {
      id: 'tkp-1',
      src: '/memes/two-buttons.jpg',
      caption: 'A BENER, B BENER, C JUGA KELIHATAN BENER',
      isGif: false,
      position: 'center 82%'
    },
    {
      id: 'tkp-2',
      src: '/memes/harold.jpg',
      caption: 'ASLINYA EMOSI, DI TKP HARUS PALING SABAR',
      isGif: false,
      position: 'center 85%'
    },
    {
      id: 'tkp-3',
      src: '/memes/typing-kermit.gif',
      caption: 'MODE ASN TELADAN SEDUNIA',
      isGif: true
    }
  ],
  ragu: [
    {
      id: 'ragu-1',
      src: '/memes/sweating-nervous.gif',
      caption: 'ANTARA B ATAU C... CAP CIP CUP DULU',
      isGif: true
    },
    {
      id: 'ragu-2',
      src: '/memes/two-buttons.jpg',
      caption: 'TANDAI RAGU-RAGU, LANJUT NOMOR BERIKUT!',
      isGif: false,
      position: 'center 82%'
    }
  ],
  panik: [
    {
      id: 'panik-1',
      src: '/memes/panic-office.gif',
      caption: 'SEMUA TETAP TENANG! WAKTU TINGGAL DIKIT!',
      isGif: true
    },
    {
      id: 'panik-2',
      src: '/memes/this-is-fine.gif',
      caption: 'WAKTU MEPET — ISI SEMUA YANG KOSONG!',
      isGif: true
    }
  ],
  lulus: [
    {
      id: 'lulus-1',
      src: '/memes/lulus-cheers.gif',
      caption: 'LULUS AMBANG BATAS! KIRIM GRUP KELUARGA!',
      isGif: true
    }
  ],
  belum_lulus: [
    {
      id: 'belum-1',
      src: '/memes/crying-cat.png',
      caption: 'GAPAPA GAGAL SIMULASI, ASLI BKN GACOR!',
      isGif: false
    },
    {
      id: 'belum-2',
      src: '/memes/harold.jpg',
      caption: 'TETAP SENYUM, CEK PEMBAHASAN & GAS ULANG',
      isGif: false,
      position: 'center 85%'
    }
  ]
};

class MemeStore {
  enabled = $state(false);
  minimized = $state(false);
  nonce = $state(0);
  popTick = $state(0);

  constructor() {
    if (browser) {
      this.enabled = window.localStorage.getItem(STORAGE_KEY) === '1';
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.minimized = false;
      this.popTick += 1;
    }
    if (browser) {
      window.localStorage.setItem(STORAGE_KEY, this.enabled ? '1' : '0');
    }
  }

  setMinimized(next: boolean) {
    this.minimized = next;
  }

  shuffle() {
    this.nonce += 1;
    this.popTick += 1;
  }

  nudge() {
    if (!this.enabled) return;
    this.minimized = false;
    this.nonce += 1;
    this.popTick += 1;
  }

  pick(mood: MemeMood, seed = 0): MemeItem {
    const list = MEME_POOL[mood];
    const idx = Math.abs(seed + this.nonce) % list.length;
    return list[idx];
  }
}

export const memeStore = new MemeStore();
