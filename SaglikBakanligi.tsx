import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const FONT_STACK =
  "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif";

const COLORS = {
  bgDark: '#061124',
  panel: 'rgba(15, 31, 58, 0.9)',
  border: 'rgba(148, 163, 184, 0.25)',
  accent: '#E11D48',
  accentGlow: '#FB7185',
  gold: '#F59E0B',
  green: '#10B981',
  cyan: '#38BDF8',
  text: '#F8FAFC',
  muted: '#94A3B8',
};

const SCENES = [
  { id: 'giris', label: 'Giriş', from: 0, dur: 180 },
  { id: 'takvim', label: 'Takvim', from: 180, dur: 240 },
  { id: 'meslek', label: '3 Meslek', from: 420, dur: 300 },
  { id: 'sartlar', label: 'Şartlar', from: 720, dur: 300 },
  { id: 'abone', label: 'Abone Ol', from: 1020, dur: 240 },
  { id: 'iller', label: 'İl Dağılımı', from: 1260, dur: 330 },
  { id: 'uyari', label: 'Uyarılar', from: 1590, dur: 270 },
  { id: 'kapanis', label: 'Kapanış', from: 1860, dur: 240 },
];

const TOTAL_FRAMES = 2100; // 70 saniye (30 fps)

const KADROLAR = [
  { ad: 'Temizlik Görevlisi', sayi: 7209, oran: 80.6, renk: '#38BDF8', not: 'En az 5 yıllık ilkokul mezunu' },
  { ad: 'Silahsız Güvenlik Görevlisi', sayi: 874, oran: 9.8, renk: '#F59E0B', not: 'Ortaokul + geçerli ÖGG kartı' },
  { ad: 'Klinik Destek Elemanı', sayi: 856, oran: 9.6, renk: '#10B981', not: 'Sağlık hizmetleri alanı lise' },
];

const ILLER = [
  { il: 'İstanbul', sayi: 1458, renk: '#E11D48' },
  { il: 'Trabzon', sayi: 702, renk: '#F59E0B' },
  { il: 'Bingöl', sayi: 323, renk: '#38BDF8' },
  { il: 'Antalya', sayi: 303, renk: '#38BDF8' },
  { il: 'Şanlıurfa', sayi: 298, renk: '#38BDF8' },
  { il: 'Bursa', sayi: 290, renk: '#10B981' },
  { il: 'Siirt', sayi: 283, renk: '#10B981' },
  { il: 'Samsun', sayi: 279, renk: '#10B981' },
  { il: 'İzmir', sayi: 96, renk: '#94A3B8' },
  { il: 'Ankara', sayi: 23, renk: '#94A3B8' },
];
