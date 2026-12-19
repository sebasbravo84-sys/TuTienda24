// Decoración del popup de diciembre. Navidad de verano: luces, bochas, brillos y sol, sin nieve.

const COLORES = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#f472b6'];
const BULBOS = 15;

export function GuirnaldaLuces() {
  return (
    <div aria-hidden="true" className="relative w-full h-10 pointer-events-none">
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path d="M0 6 Q25 22 50 8 T100 8 T150 8 T200 8 T250 8 T300 6" fill="none" stroke="#86efac" strokeOpacity="0.45" strokeWidth="1.5" />
      </svg>
      {Array.from({ length: BULBOS }, (_, i) => (
        <span
          key={i}
          className="navidad-luz absolute w-2.5 h-3.5 rounded-b-full rounded-t-sm -translate-x-1/2"
          style={{
            left: `${((i + 0.5) / BULBOS) * 100}%`,
            top: i % 2 ? 15 : 9,
            background: COLORES[i % COLORES.length],
            boxShadow: `0 0 10px 3px ${COLORES[i % COLORES.length]}88`,
            animationDelay: `${(i % 5) * 0.35}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Brillos() {
  const puntos = [
    { c: 'top-14 left-4 text-xl' },
    { c: 'top-32 right-5 text-base' },
    { c: 'top-1/2 left-3 text-sm' },
    { c: 'top-[62%] right-3 text-xl' },
    { c: 'bottom-28 left-5 text-base' },
  ];
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
      {/* Sol de verano */}
      <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full" style={{ background: 'radial-gradient(circle, rgba(253,224,71,0.35) 0%, transparent 70%)' }} />
      {puntos.map((p, i) => (
        <span key={i} className={`navidad-luz absolute text-amber-300 ${p.c}`} style={{ animationDelay: `${i * 0.5}s` }}>✦</span>
      ))}
    </div>
  );
}

export function Arbolito() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 80" className="w-12 h-16 shrink-0">
      <rect x="27" y="66" width="10" height="12" rx="2" fill="#92400e" />
      <path d="M32 10 L48 32 H40 L54 50 H44 L60 68 H4 L20 50 H10 L24 32 H16 Z" fill="#16a34a" stroke="#4ade80" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M18 56 Q32 66 48 54 M22 40 Q32 46 42 38" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
      {[[27, 28, '#f87171'], [39, 44, '#60a5fa'], [23, 50, '#fbbf24'], [44, 61, '#f87171'], [18, 63, '#f472b6'], [32, 58, '#fef3c7']].map(([x, y, f]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={f} className="navidad-luz" style={{ animationDelay: `${(x % 5) * 0.3}s` }} />
      ))}
      <path d="M32 0 l3 7 7 1 -5 5 2 7 -7 -4 -7 4 2 -7 -5 -5 7 -1 Z" fill="#fde047" />
    </svg>
  );
}

export function Regalos() {
  return (
    <svg aria-hidden="true" viewBox="0 0 76 64" className="w-16 h-14 shrink-0">
      <rect x="4" y="28" width="36" height="34" rx="3" fill="#dc2626" />
      <rect x="2" y="22" width="40" height="10" rx="3" fill="#ef4444" />
      <rect x="18" y="22" width="8" height="40" fill="#fbbf24" />
      <path d="M22 22 C12 6 4 16 22 22 C40 16 32 6 22 22 Z" fill="#fbbf24" />
      <rect x="44" y="40" width="28" height="22" rx="3" fill="#059669" />
      <rect x="42" y="35" width="32" height="8" rx="3" fill="#10b981" />
      <rect x="55" y="35" width="6" height="27" fill="#fef3c7" />
      <path d="M58 35 C50 24 44 31 58 35 C72 31 66 24 58 35 Z" fill="#fef3c7" />
    </svg>
  );
}
