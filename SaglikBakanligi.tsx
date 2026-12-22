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
  bgMid: '#0D213F',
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

const TOTAL_FRAMES = 2100;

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

const formatTr = (n: number) => Math.round(n).toLocaleString('tr-TR');

const SceneWrapper: React.FC<{ dur: number; children: React.ReactNode }> = ({
  dur,
  children,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [dur - 14, dur], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const y = interpolate(frame, [0, 16], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        padding: '92px 84px 104px 84px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const AboneOlKutusu: React.FC<{
  baslik: string;
  altBaslik: string;
  kapanisModu?: boolean;
}> = ({ baslik, altBaslik, kapanisModu = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const clicked = frame >= 76;
  const pressScale =
    frame >= 70 && frame <= 80
      ? interpolate(frame, [70, 75, 80], [1, 0.9, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const cursorX = interpolate(frame, [20, 68], [320, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [20, 68], [130, 8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorOpacity = interpolate(frame, [16, 26, 130, 155], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bellActive = frame >= 115;
  const bellRotate =
    frame >= 115 && frame <= 170
      ? Math.sin((frame - 115) * 0.85) *
        20 *
        interpolate(frame, [115, 170], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const perks = [
    'Yeni kamu ve işçi alımlarını ilk sen gör',
    'Başvuru şartları ve kura tarihlerini kaçırma',
    'Sorularını yoruma yaz, güncel duyuruları takip et',
  ];

  return (
    <div
      style={{
        transform: `scale(${cardPop})`,
        background:
          'linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.94))',
        border: `2px solid ${COLORS.accent}`,
        borderRadius: 32,
        padding: kapanisModu ? '46px 60px' : '54px 68px',
        boxShadow: '0 28px 80px rgba(225, 29, 72, 0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 50,
      }}
    >
      <div style={{ flex: 1.2 }}>
        <div
          style={{
            display: 'inline-block',
            backgroundColor: COLORS.gold,
            color: '#0B1120',
            fontWeight: 900,
            fontSize: 20,
            padding: '8px 20px',
            borderRadius: 999,
            letterSpacing: 1,
            marginBottom: 18,
          }}
        >
          TAMAMEN ÜCRETSİZ DESTEK
        </div>

        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.12,
            marginBottom: 14,
          }}
        >
          {baslik}
        </div>
        <div
          style={{
            fontSize: 28,
            color: COLORS.muted,
            marginBottom: 30,
          }}
        >
          {altBaslik}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {perks.map((p, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontSize: 25,
                color: COLORS.text,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 999,
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  color: COLORS.green,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          flex: 0.9,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          backgroundColor: 'rgba(6, 17, 36, 0.8)',
          padding: '44px 36px',
          borderRadius: 28,
          border: `1px solid ${COLORS.border}`,
          position: 'relative',
        }}
      >
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: 999,
            background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.gold})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 40,
            fontWeight: 900,
            marginBottom: 16,
            boxShadow: '0 10px 30px rgba(225, 29, 72, 0.45)',
          }}
        >
          KD
        </div>
        <div style={{ fontSize: 34, fontWeight: 900, marginBottom: 6 }}>
          @Kpssduyuru
        </div>
        <div style={{ fontSize: 20, color: COLORS.muted, marginBottom: 30 }}>
          Günlük Kamu & KPSS Duyuruları
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            position: 'relative',
          }}
        >
          <div
            style={{
              transform: `scale(${pressScale})`,
              backgroundColor: clicked ? '#334155' : '#DC2626',
              color: '#FFFFFF',
              padding: '20px 44px',
              borderRadius: 999,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 1,
              boxShadow: clicked
                ? 'none'
                : '0 12px 35px rgba(220, 38, 38, 0.6)',
              border: clicked ? '2px solid #10B981' : '2px solid transparent',
            }}
          >
            {clicked ? 'ABONE OLUNDU ✓' : 'ABONE OL'}
          </div>

          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              backgroundColor: bellActive
                ? 'rgba(245, 158, 11, 0.2)'
                : 'rgba(148, 163, 184, 0.15)',
              border: `2px solid ${bellActive ? COLORS.gold : COLORS.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${bellRotate}deg)`,
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9Z"
                fill={bellActive ? COLORS.gold : 'none'}
                stroke={bellActive ? COLORS.gold : '#CBD5E1'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.73 21a2 2 0 0 1-3.46 0"
                stroke={bellActive ? COLORS.gold : '#CBD5E1'}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <svg
            width="52"
            height="52"
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              left: 110,
              top: 26,
              opacity: cursorOpacity,
              transform: `translate(${cursorX}px, ${cursorY}px)`,
              filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.6))',
            }}
          >
            <path
              d="M4 2l16 9-7 2-3 8L4 2z"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 20,
            color: bellActive ? COLORS.gold : COLORS.muted,
            fontWeight: 700,
          }}
        >
          {bellActive ? 'Bildirimler Açık! İlk sen haberdar ol' : 'Abone ol ve zil simgesine tıkla'}
        </div>
      </div>
    </div>
  );
};

export const SaglikBakanligiVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeChapter =
    SCENES.findIndex((s) => frame >= s.from && frame < s.from + s.dur) ?? 0;

  const tickerText =
    'SAĞLIK BAKANLIĞI 8.939 SÜREKLİ İŞÇİ ALIMI   •   KPSS YOK, SINAV YOK, NOTER KURASI   •   BAŞVURU: 22 – 28 ARALIK 2026 (İŞKUR e-ŞUBE)   •   KURA TARİHİ: 2 ŞUBAT 2027 ANKARA   •   ÜCRETSİZ DUYURULAR İÇİN @Kpssduyuru KANALINA ABONE OLMAYI UNUTMA   •   ';
  const tickerWidth = 3100;
  const tickerX = -((frame * 2.8) % tickerWidth);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 20%, #152E56 0%, ${COLORS.bgDark} 65%)`,
        fontFamily: FONT_STACK,
        color: COLORS.text,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: 999,
          background: 'rgba(225, 29, 72, 0.14)',
          filter: 'blur(120px)',
          right: -180,
          top: -180,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: 999,
          background: 'rgba(56, 189, 248, 0.12)',
          filter: 'blur(120px)',
          left: -150,
          bottom: 40,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 74,
          padding: '0 64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(6, 17, 36, 0.82)',
          borderBottom: `1px solid ${COLORS.border}`,
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              backgroundColor: COLORS.accent,
              width: 14,
              height: 14,
              borderRadius: 999,
            }}
          />
          <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: 1 }}>
            SAĞLIK BAKANLIĞI İŞÇİ ALIMI
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {SCENES.map((s, idx) => {
            const isActive = idx === activeChapter;
            const isPast = idx < activeChapter;
            return (
              <div
                key={s.id}
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 700,
                  backgroundColor: isActive
                    ? COLORS.accent
                    : isPast
                      ? 'rgba(16, 185, 129, 0.2)'
                      : 'rgba(148, 163, 184, 0.12)',
                  color: isActive
                    ? '#FFFFFF'
                    : isPast
                      ? COLORS.green
                      : COLORS.muted,
                }}
              >
                {s.label}
              </div>
            );
          })}
        </div>

        <div
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: COLORS.gold,
          }}
        >
          @Kpssduyuru
        </div>
      </div>

      <Sequence from={0} durationInFrames={180}>
        <SceneWrapper dur={180}>
          <GirisSahnesi />
        </SceneWrapper>
      </Sequence>

      <Sequence from={180} durationInFrames={240}>
        <SceneWrapper dur={240}>
          <TakvimSahnesi />
        </SceneWrapper>
      </Sequence>

      <Sequence from={420} durationInFrames={300}>
        <SceneWrapper dur={300}>
          <MeslekSahnesi />
        </SceneWrapper>
      </Sequence>

      <Sequence from={720} durationInFrames={300}>
        <SceneWrapper dur={300}>
          <SartlarSahnesi />
        </SceneWrapper>
      </Sequence>

      <Sequence from={1020} durationInFrames={240}>
        <SceneWrapper dur={240}>
          <AboneOlKutusu
            baslik="Sonuçları Kaçırmamak İçin Abone Ol!"
            altBaslik="Kura ve yeni alım ilanları açıklandığı an ücretsiz bildirim al."
          />
        </SceneWrapper>
      </Sequence>

      <Sequence from={1260} durationInFrames={330}>
        <SceneWrapper dur={330}>
          <IlDagilimiSahnesi />
        </SceneWrapper>
      </Sequence>

      <Sequence from={1590} durationInFrames={270}>
        <SceneWrapper dur={270}>
          <UyariSahnesi />
        </SceneWrapper>
      </Sequence>

      <Sequence from={1860} durationInFrames={240}>
        <SceneWrapper dur={240}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.gold }}>
              Hangi ilden ve hangi mesleğe başvuruyorsun? Yorumlara yaz!
            </div>
          </div>
          <AboneOlKutusu
            baslik="Beğendiysen Kanalımıza Abone Ol!"
            altBaslik="Yeni kamu ilanları ve kura sonuçları her gün @Kpssduyuru’da."
            kapanisModu
          />
        </SceneWrapper>
      </Sequence>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 58,
          height: 5,
          backgroundColor: 'rgba(148, 163, 184, 0.2)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(frame / TOTAL_FRAMES) * 100}%`,
            background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.gold})`,
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 58,
          backgroundColor: COLORS.accent,
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#0B1120',
            color: COLORS.gold,
            height: '100%',
            padding: '0 28px',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 900,
            fontSize: 20,
            letterSpacing: 1,
            zIndex: 5,
            flexShrink: 0,
          }}
        >
          SON DAKİKA
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
          <div
            style={{
              display: 'flex',
              transform: `translateX(${tickerX}px)`,
              whiteSpace: 'nowrap',
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            <div style={{ width: tickerWidth, flexShrink: 0 }}>
              {tickerText}
            </div>
            <div style={{ width: tickerWidth, flexShrink: 0 }}>
              {tickerText}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 64,
          bottom: 78,
          opacity: frame > 90 && frame < 1010 ? 0.92 : 0,
          backgroundColor: 'rgba(220, 38, 38, 0.92)',
          padding: '8px 18px',
          borderRadius: 999,
          fontSize: 17,
          fontWeight: 800,
          transform: `scale(${1 + Math.sin(frame / (fps * 0.45)) * 0.03})`,
        }}
      >
        🔔 Ücretsiz Abone Ol • @Kpssduyuru
      </div>
    </AbsoluteFill>
  );
};

const GirisSahnesi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sayi = interpolate(frame, [10, 65], [0, 8939], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeScale = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 70 }}>
      <div style={{ flex: 1.2 }}>
        <div
          style={{
            display: 'inline-block',
            transform: `scale(${badgeScale})`,
            backgroundColor: COLORS.accent,
            padding: '10px 24px',
            borderRadius: 999,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 1.5,
            marginBottom: 24,
          }}
        >
          🚨 BAŞVURULAR BAŞLADI
        </div>

        <div style={{ fontSize: 74, fontWeight: 900, lineHeight: 1.08 }}>
          SAĞLIK BAKANLIĞI
        </div>
        <div
          style={{
            fontSize: 124,
            fontWeight: 900,
            color: COLORS.gold,
            lineHeight: 1,
            margin: '16px 0',
          }}
        >
          {formatTr(sayi)} İŞÇİ
        </div>
        <div style={{ fontSize: 38, color: '#E2E8F0', fontWeight: 700 }}>
          KPSS YOK • SINAV YOK • NOTER KURASI
        </div>
      </div>

      <div
        style={{
          flex: 0.75,
          backgroundColor: COLORS.panel,
          border: `2px solid ${COLORS.accent}`,
          borderRadius: 32,
          padding: '44px 40px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            margin: '0 auto 24px auto',
            borderRadius: 28,
            backgroundColor: 'rgba(225, 29, 72, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="62" height="62" viewBox="0 0 24 24" fill="none">
            <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" fill={COLORS.accent} />
          </svg>
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, marginBottom: 14 }}>
          SÜREKLİ İŞÇİ ALIMI
        </div>
        <div style={{ fontSize: 24, color: COLORS.muted, lineHeight: 1.45 }}>
          56 İlde Kadro Açıldı
          <br />
          <span style={{ color: COLORS.accentGlow, fontWeight: 800 }}>
            25 İlde Kadro Yok!
          </span>
        </div>
      </div>
    </div>
  );
};

const TakvimSahnesi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { baslik: 'BAŞVURU BAŞLANGIÇ', deger: '22 Aralık 2026', alt: 'Salı günü açıldı', renk: COLORS.cyan },
    { baslik: 'SON BAŞVURU', deger: '28 Aralık 2026', alt: 'Toplam 7 gün süre', renk: COLORS.accent },
    { baslik: 'BAŞVURU ADRESİ', deger: 'İŞKUR e-Şube', alt: 'esube.iskur.gov.tr / ALO 170', renk: COLORS.gold },
    { baslik: 'NOTER KURASI', deger: '2 Şubat 2027', alt: 'Ankara’da çekilecek', renk: COLORS.green },
  ];

  return (
    <div>
      <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 14 }}>
        Başvuru ve Kura Takvimi
      </div>
      <div style={{ fontSize: 26, color: COLORS.muted, marginBottom: 40 }}>
        38.000’lik paketin dağılımı: 29.061 sözleşmeli (KPSS) +{' '}
        <span style={{ color: COLORS.gold, fontWeight: 800 }}>
          8.939 sürekli işçi (KPSS’siz)
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {cards.map((c, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - idx * 12),
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={c.baslik}
              style={{
                transform: `scale(${pop})`,
                backgroundColor: COLORS.panel,
                borderLeft: `8px solid ${c.renk}`,
                borderRadius: 22,
                padding: '34px 36px',
              }}
            >
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: c.renk,
                  letterSpacing: 1,
                  marginBottom: 8,
                }}
              >
                {c.baslik}
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, marginBottom: 6 }}>
                {c.deger}
              </div>
              <div style={{ fontSize: 23, color: COLORS.muted }}>{c.alt}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MeslekSahnesi: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div>
      <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 12 }}>
        Hangi Meslekte Kaç Kadro Var?
      </div>
      <div style={{ fontSize: 26, color: COLORS.muted, marginBottom: 46 }}>
        Toplam 8.939 sürekli işçi kadrosunun yaklaşık %81’i temizlik görevlisi.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
        {KADROLAR.map((k, idx) => {
          const progress = interpolate(
            frame,
            [18 + idx * 24, 90 + idx * 24],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          return (
            <div
              key={k.ad}
              style={{
                backgroundColor: COLORS.panel,
                borderRadius: 24,
                padding: '28px 36px',
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 14,
                }}
              >
                <div>
                  <span style={{ fontSize: 36, fontWeight: 900 }}>{k.ad}</span>
                  <span style={{ fontSize: 22, color: COLORS.muted, marginLeft: 18 }}>
                    ({k.not})
                  </span>
                </div>
                <div style={{ fontSize: 44, fontWeight: 900, color: k.renk }}>
                  {formatTr(k.sayi * progress)}{' '}
                  <span style={{ fontSize: 24, color: COLORS.muted }}>
                    (%{k.oran})
                  </span>
                </div>
              </div>

              <div
                style={{
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: 'rgba(148, 163, 184, 0.16)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${k.oran * progress}%`,
                    backgroundColor: k.renk,
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SartlarSahnesi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    {
      title: 'YAŞ ŞARTI: 18 – 40',
      desc: '22 Aralık 1986 ve sonrasında doğanlar başvurabilir. 28 Aralık itibarıyla 18 yaş tamamlanmış olmalı.',
      color: COLORS.gold,
    },
    {
      title: 'TEMİZLİK GÖREVLİSİ',
      desc: 'En az 5 yıllık ilkokul mezunu olmak yeterli (ortaokul, lise, üniversite mezunları da başvurabilir).',
      color: COLORS.cyan,
    },
    {
      title: 'SİLAHSIZ GÜVENLİK',
      desc: 'En az ortaokul mezunu + son başvuru tarihinde geçerli özel güvenlik kimlik kartı (silahlı kart da geçerli).',
      color: COLORS.accentGlow,
    },
    {
      title: 'KLİNİK DESTEK ELEMANI',
      desc: 'Lise sağlık hizmetleri alanı: Hemşire yrd., ebe yrd. veya sağlık bakım teknisyenliği mezunu olmalı.',
      color: COLORS.green,
    },
  ];

  return (
    <div>
      <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 34 }}>
        Kimler Başvurabilir? (Önemli Şartlar)
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        {items.map((item, idx) => {
          const s = spring({
            frame: Math.max(0, frame - idx * 14),
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={item.title}
              style={{
                transform: `scale(${s})`,
                backgroundColor: COLORS.panel,
                borderTop: `6px solid ${item.color}`,
                borderRadius: 22,
                padding: '32px 34px',
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  color: item.color,
                  marginBottom: 14,
                }}
              >
                {item.title}
              </div>
              <div style={{ fontSize: 24, lineHeight: 1.45, color: '#E2E8F0' }}>
                {item.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const IlDagilimiSahnesi: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', gap: 44, alignItems: 'stretch' }}>
      <div style={{ flex: 1.35 }}>
        <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 8 }}>
          Öne Çıkan İllerde Kadro Sayıları
        </div>
        <div style={{ fontSize: 22, color: COLORS.muted, marginBottom: 24 }}>
          Sadece adrese dayalı nüfus kaydındaki iline başvurabilirsin.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {ILLER.map((item, idx) => {
            const p = interpolate(
              frame,
              [10 + idx * 8, 55 + idx * 8],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const widthPct = Math.max(6, (item.sayi / 1458) * 100);
            return (
              <div
                key={item.il}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div style={{ width: 150, fontSize: 24, fontWeight: 800 }}>
                  {item.il}
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 30,
                    backgroundColor: 'rgba(148, 163, 184, 0.14)',
                    borderRadius: 999,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${widthPct * p}%`,
                      backgroundColor: item.renk,
                      borderRadius: 999,
                    }}
                  />
                </div>
                <div
                  style={{
                    width: 90,
                    textAlign: 'right',
                    fontSize: 25,
                    fontWeight: 900,
                    color: item.renk,
                  }}
                >
                  {formatTr(item.sayi * p)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          flex: 0.72,
          backgroundColor: 'rgba(225, 29, 72, 0.14)',
          border: `2px solid ${COLORS.accent}`,
          borderRadius: 28,
          padding: '38px 34px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: COLORS.gold,
            fontWeight: 900,
            marginBottom: 10,
          }}
        >
          BÜYÜK SÜRPRİZ
        </div>
        <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1 }}>
          56 İL AÇIK
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            color: COLORS.accentGlow,
            margin: '16px 0 22px 0',
          }}
        >
          25 İlde Kadro Yok
        </div>
        <div style={{ fontSize: 23, lineHeight: 1.5, color: '#E2E8F0' }}>
          Kadro açılmayan bazı büyük iller:
          <br />
          <strong style={{ color: COLORS.gold }}>
            Kayseri, Eskişehir, Denizli, Erzurum, Elazığ, Van
          </strong>
        </div>
      </div>
    </div>
  );
};

const UyariSahnesi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const list = [
    'Her aday yalnızca 1 iş yeri ve 1 meslek için başvurabilir.',
    'Üniversite mezunu olmak kurada ekstra öncelik sağlamaz.',
    'Kadro sayısı kadar asıl ve aynı sayıda yedek aday belirlenir.',
    'Sonuçlar ve evrak tarihleri internetten ilan edilir (tebligat sayılır).',
    'Göreve başlama ücreti yasal asgari ücrettir; 1 aylık deneme süresi vardır.',
  ];

  return (
    <div>
      <div
        style={{
          fontSize: 54,
          fontWeight: 900,
          color: COLORS.gold,
          marginBottom: 32,
        }}
      >
        ⚠️ Başvurmadan Önce Bu 5 Kuralı Bil!
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {list.map((text, idx) => {
          const s = spring({
            frame: Math.max(0, frame - idx * 14),
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={idx}
              style={{
                transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`,
                opacity: s,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                backgroundColor: COLORS.panel,
                padding: '24px 32px',
                borderRadius: 18,
                borderLeft: `6px solid ${idx === 0 ? COLORS.accent : COLORS.gold}`,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              <span style={{ color: COLORS.gold, fontSize: 32, fontWeight: 900 }}>
                0{idx + 1}
              </span>
              <span>{text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
