// Abertura da landing page: o símbolo Degrau se monta e termina parado.
// Coluna curta (quem chega com a dor) e coluna alta (onde a empresa quer chegar) sobem;
// a barra (o trabalho que liga as duas) atravessa, um pulso de luz marca o encontro
// e um brilho passa pelo símbolo. Menos de 5 s: não precisa de botão de pausa (WCAG 2.2.2).
// Fundo igual ao do topo da página (tinta), sem texto: o título fica no HTML, acessível.
import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const TINTA = '#0E0E10';
const BRANCO = '#FFFFFF';
const AZUL_GELO = '#C9DAF6';
const AZUL_CEU = '#6F9BE8';

export const DURACAO_HERO = 135; // 4,5 s a 30 fps

export const HeroLanding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const mola = (atraso: number, damping = 16) => spring({ frame: frame - atraso, fps, config: { damping, mass: 0.8, stiffness: 110 } });

  const curta = mola(8);
  const alta = mola(20);
  const barra = spring({ frame: frame - 38, fps, config: { damping: 200, stiffness: 90 } }); // sem repique: a barra encaixa
  const linha = interpolate(frame, [0, 22], [0, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const linhaSome = interpolate(frame, [60, 95], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pulso = interpolate(frame, [52, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const brilho = interpolate(frame, [48, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * (1 + 0.05 * Math.sin(frame / 9));
  const varredura = interpolate(frame, [82, 122], [-30, 78], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });

  const S = width * 0.6; // símbolo ocupa 60% do quadro

  return (
    <AbsoluteFill style={{ background: TINTA, alignItems: 'center', justifyContent: 'center' }}>
      {/* brilho marinho atrás do símbolo, como nas peças da marca */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 56% 52%, rgba(46,90,170,.42) 0%, rgba(11,31,58,.22) 34%, rgba(14,14,16,0) 62%)',
          opacity: brilho,
        }}
      />
      <svg width={S} height={S} viewBox="0 0 48 48" aria-hidden style={{ overflow: 'visible', position: 'relative' }}>
        <defs>
          <linearGradient id="barra" x1="14" x2="34" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={BRANCO} />
            <stop offset="1" stopColor={barra < 0.98 ? AZUL_GELO : BRANCO} />
          </linearGradient>
          <linearGradient id="luz" x1={varredura - 8} x2={varredura + 8} y1="0" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={AZUL_GELO} stopOpacity="0" />
            <stop offset="0.5" stopColor={AZUL_CEU} stopOpacity="0.85" />
            <stop offset="1" stopColor={AZUL_GELO} stopOpacity="0" />
          </linearGradient>
          <clipPath id="simbolo">
            <rect x="5" y={42 - 24 * curta} width="11" height={24 * curta} rx="2" />
            <rect x="32" y={42 - 36 * alta} width="11" height={36 * alta} rx="2" />
            <rect x="14" y="25" width={20 * barra} height="9" />
          </clipPath>
        </defs>

        {/* chão: de onde o degrau nasce */}
        <rect x={24 - 26 * linha} y="41.85" width={52 * linha} height="0.3" fill={AZUL_GELO} opacity={0.35 * linhaSome} />

        <rect x="5" y={42 - 24 * curta} width="11" height={24 * curta} rx="2" fill={BRANCO} />
        <rect x="32" y={42 - 36 * alta} width="11" height={36 * alta} rx="2" fill={BRANCO} />
        <rect x="14" y="25" width={20 * barra} height="9" fill="url(#barra)" />

        {/* luz que passa pelo símbolo já montado */}
        <rect x="0" y="0" width="48" height="48" fill="url(#luz)" clipPath="url(#simbolo)" />

        {/* pulso no encontro da barra com a coluna alta */}
        <circle cx="33" cy="29.5" r={2 + 16 * pulso} fill="none" stroke={AZUL_CEU} strokeWidth={0.5 * (1 - pulso)} opacity={frame < 52 ? 0 : (1 - pulso) * 0.9} />
      </svg>
    </AbsoluteFill>
  );
};
