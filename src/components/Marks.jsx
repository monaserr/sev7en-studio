import { useState } from 'react';

/* Original winged-7 mark, drawn as inline SVG. */
export function Winged7({ width = 64, className = '' }) {
  return (
    <svg
      viewBox="0 0 160 90"
      width={width}
      role="img"
      aria-label="Winged seven"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      className={className}
    >
      <path d="M62 34 C44 22 26 18 8 22 C24 30 38 40 52 50" />
      <path d="M64 48 C48 40 32 38 16 42 C30 48 44 56 56 62" />
      <path d="M98 34 C116 22 134 18 152 22 C136 30 122 40 108 50" />
      <path d="M96 48 C112 40 128 38 144 42 C130 48 116 56 104 62" />
      <path d="M66 20 H96 L80 74" strokeWidth="5" />
    </svg>
  );
}

function MarkGroup({ line, transform }) {
  return (
    <g transform={transform} fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" opacity=".75">
      <path d="M62 34 C44 22 26 18 8 22 C24 30 38 40 52 50" />
      <path d="M98 34 C116 22 134 18 152 22 C136 30 122 40 108 50" />
      <path d="M66 20 H96 L80 74" strokeWidth="10" />
    </g>
  );
}

/* Tonal garment illustration — sits behind every photo as a fallback. */
export function Garment({ type, shade, line }) {
  const rib = (x) => (
    <path d={`M${x} 168v14M${x + 9} 168v14M${x + 18} 168v14`} stroke={line} strokeWidth="2" opacity=".5" />
  );
  const shapes = {
    Sweatshirts: (
      <>
        <path d="M62 42 L34 58 L22 132 L46 138 L52 108 V182 H148 V108 L154 138 L178 132 L166 58 L138 42 C128 54 72 54 62 42Z" fill={shade} />
        <path d="M62 42 C72 54 128 54 138 42 C130 64 70 64 62 42Z" fill={line} opacity=".35" />
        <path d="M52 168 H148 V182 H52Z" fill={line} opacity=".28" />
        {rib(64)}
        {rib(118)}
        <path d="M24 124 L48 130 M152 130 L176 124" stroke={line} strokeWidth="7" opacity=".3" />
        <MarkGroup line={line} transform="translate(82,118) scale(.22)" />
      </>
    ),
    Tees: (
      <>
        <path d="M64 44 L30 62 L44 96 L54 88 V180 H146 V88 L156 96 L170 62 L136 44 C126 58 74 58 64 44Z" fill={shade} />
        <path d="M64 44 C74 58 126 58 136 44 C128 68 72 68 64 44Z" fill={line} opacity=".35" />
        <path d="M54 168 H146" stroke={line} strokeWidth="2" opacity=".45" />
        <path d="M38 84 L50 90 M150 90 L162 84" stroke={line} strokeWidth="2" opacity=".45" />
        <MarkGroup line={line} transform="translate(82,118) scale(.22)" />
      </>
    ),
    Hoodies: (
      <>
        <path d="M66 52 C66 24 134 24 134 52 C134 66 122 74 100 74 C78 74 66 66 66 52Z" fill={line} opacity=".55" />
        <path d="M60 58 L34 72 L24 140 L48 146 L54 116 V184 H146 V116 L152 146 L176 140 L166 72 L140 58 C130 70 70 70 60 58Z" fill={shade} />
        <path d="M76 62 C84 76 116 76 124 62 C118 84 82 84 76 62Z" fill={line} opacity=".4" />
        <path d="M90 78 L86 104 M110 78 L114 104" stroke={line} strokeWidth="3" strokeLinecap="round" />
        <circle cx="86" cy="107" r="3" fill={line} />
        <circle cx="114" cy="107" r="3" fill={line} />
        <path d="M72 146 H128 L120 180 H80Z" fill={line} opacity=".22" />
        <path d="M54 172 H146 V184 H54Z" fill={line} opacity=".28" />
      </>
    ),
    Caps: (
      <>
        <path d="M38 118 C38 66 66 44 100 44 C134 44 162 66 162 118Z" fill={shade} />
        <path d="M100 44 C84 66 78 90 78 118 M100 44 C116 66 122 90 122 118" stroke={line} strokeWidth="2.5" fill="none" opacity=".55" />
        <circle cx="100" cy="42" r="6" fill={line} opacity=".7" />
        <path d="M22 118 H178 C186 118 188 132 178 136 C130 148 70 148 22 136 C12 132 14 118 22 118Z" fill={shade} />
        <path d="M22 118 H178 C186 118 188 132 178 136 C130 148 70 148 22 136 C12 132 14 118 22 118Z" fill={line} opacity=".22" />
        <g transform="translate(76,72) scale(.3)" fill="none" stroke={line} strokeWidth="7" strokeLinecap="round">
          <path d="M62 34 C44 22 26 18 8 22 C24 30 38 40 52 50" />
          <path d="M98 34 C116 22 134 18 152 22 C136 30 122 40 108 50" />
          <path d="M66 20 H96 L80 74" strokeWidth="10" />
        </g>
      </>
    ),
  };
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`${type.slice(0, -1)} illustration`}>
      {shapes[type] || shapes.Tees}
    </svg>
  );
}

/* Real product photo with the tonal garment illustration behind it.
   If the photo fails to load it removes itself and the illustration shows. */
export function Photo({ product, src, alt, eager = false, imgClassName = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="photo">
      <Garment type={product.cat} shade={product.fill} line={product.line} />
      {!failed && (
        <img
          src={src || product.img}
          alt={alt ?? `${product.name} — ${product.shade}`}
          loading={eager ? undefined : 'lazy'}
          onError={() => setFailed(true)}
          className={imgClassName}
        />
      )}
    </span>
  );
}

/* Small thumbnail used in cart lines, search hits and admin rows. */
export function Thumb({ product, className = 'line-art' }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={className}>
      {!failed && (
        <img src={product.img} alt="" loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  );
}
