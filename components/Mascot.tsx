import { useId } from "react";

// Donki, el burrito alemán de DankeDonkey, en el estilo del logo: de perfil, trazo azul marino y la bandera en una oreja.
// Cambia de cara y de orejas según el estado, parpadea y mueve las orejas.
// Las coordenadas son las del logo (public/icons/burro-512.png).

export type Mood = "happy" | "cheer" | "sad" | "think" | "sleepy";

const INK = "#1b2c4f";
const line = { fill: "none", stroke: INK, strokeWidth: 12, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const shape = { ...line, fill: "#fff" } as const;
/** Borde blanco por fuera del trazo: despega al burro del fondo en modo oscuro. */
const halo = { ...line, stroke: "#fff", strokeWidth: 26 } as const;

// Rotación de cada oreja según el ánimo (izquierda, derecha), en grados.
const EARS: Record<Mood, [number, number]> = {
  happy: [0, 0],
  cheer: [8, -8],
  sad: [-58, 58],
  think: [0, 30],
  sleepy: [-32, 34],
};

const EAR_L = "M196 212 C150 185 130 130 145 66 C185 90 216 130 218 172";
const EAR_R = "M279 216 C276 140 322 84 372 66 C392 140 376 210 309 242";
const EAR_R_FLAG = "M306 238 C300 170 326 100 372 66 C392 140 376 210 309 242 Z";
const HEAD = "M197 211 C165 226 149 246 152 274 C154 300 136 312 130 332 L222 408 C270 402 320 380 330 300 L335 235 L290 190 L240 180 Z";
const NECK = "M243 408 C246 436 240 456 234 476 C310 474 380 436 410 350 L335 232 L270 300 Z";
const MANE = "M344 214 C366 224 380 240 386 262 L364 254 C386 270 400 290 405 318 L384 308 C398 324 406 336 410 350 L387 392 L335 235 Z";
const MUZZLE = "M130 332 C162 320 194 330 201 358 C218 362 228 376 226 392 C224 404 214 408 208 414 C188 448 140 452 124 416 C98 396 98 346 130 332 Z";

function Ear({ side, rot, wiggle, children }: { side: "l" | "r"; rot: number; wiggle: boolean; children: React.ReactNode }) {
  const [x, y] = side === "l" ? [206, 200] : [298, 226];
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <g className={wiggle ? `ear-wiggle ear-${side}` : undefined} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</g>
    </g>
  );
}

function Mouth({ mood }: { mood: Mood }) {
  if (mood === "cheer")
    return (
      <>
        <path d="M126 402 C156 412 186 404 204 382 C210 424 188 446 160 444 C140 442 128 426 126 402 Z" {...line} fill="#c8102e" />
        <path d="M192 378 L212 388" {...line} />
      </>
    );
  if (mood === "sad") return <path d="M140 426 C152 404 180 400 200 414" {...line} />;
  if (mood === "think") return <path d="M150 416 L196 406" {...line} />;
  if (mood === "sleepy") return <ellipse cx="172" cy="412" rx="13" ry="10" fill={INK} />;
  return <><path d="M124 416 C158 424 188 414 202 390" {...line} /><path d="M190 386 L208 394" {...line} /></>;
}

function Eye({ mood }: { mood: Mood }) {
  if (mood === "cheer") return <path d="M222 302 Q243 268 266 298" {...line} />;
  if (mood === "sleepy") return <path d="M222 292 Q244 312 266 290" {...line} />;
  const [dx, dy] = mood === "think" ? [-3, -7] : mood === "sad" ? [-3, 5] : [0, 0];
  return (
    <>
      <circle cx={244 + dx} cy={294 + dy} r="17" fill={INK} />
      <circle cx={250 + dx} cy={287 + dy} r="5.5" fill="#fff" />
    </>
  );
}

const BROW: Partial<Record<Mood, string>> = {
  happy: "M232 262 Q252 252 270 266",
  cheer: "M228 250 Q248 236 270 250",
  sad: "M222 268 Q240 250 262 250",
  think: "M224 250 Q246 230 272 246",
};

export default function Mascot({ mood = "happy", size = 96, animate = true, flip = false }: { mood?: Mood; size?: number; animate?: boolean; flip?: boolean }) {
  const clip = `oreja${useId().replace(/\W/g, "")}`;
  const cls = animate ? { happy: "m-bob", cheer: "m-jump", sad: "m-shake", think: "m-bob", sleepy: "m-bob" }[mood] : "";
  const [el, er] = EARS[mood];
  const wiggle = animate && mood !== "sad";
  const blink = animate && (mood === "happy" || mood === "think");
  return (
    <svg className={`mascot-svg ${cls}`} width={size} height={size} viewBox="38 42 442 442" role="img" aria-label={`Donki, el burrito (${mood})`}>
      {/* flip: mira a la derecha, hacia el globo o el texto que acompaña */}
      <g transform={flip ? "translate(518 0) scale(-1 1)" : undefined}>
      <clipPath id={clip}><path d={EAR_R_FLAG} /></clipPath>
      {[HEAD, NECK, MANE, MUZZLE].map((d) => <path key={d} d={d} {...halo} />)}

      <Ear side="l" rot={el} wiggle={wiggle}>
        <path d={EAR_L} {...halo} />
        <path d={EAR_L} {...shape} />
        <path d="M158 112 C182 128 192 152 186 178" {...line} />
      </Ear>

      {/* cuello y crin */}
      <path d={MANE} {...shape} />
      <path d={NECK} fill="#fff" />
      <path d="M243 408 C246 436 240 456 234 476 C310 474 380 436 410 350" {...line} />
      <path d="M335 235 L387 392" {...line} />

      {/* cabeza */}
      <path d={HEAD} fill="#fff" />
      <path d="M197 211 C165 226 149 246 152 274 C154 300 136 312 130 332" {...line} />
      <path d="M222 408 C270 402 324 380 320 316" {...line} />

      {/* oreja de la bandera */}
      <Ear side="r" rot={er} wiggle={wiggle}>
        <path d={EAR_R} {...halo} />
        <path d={EAR_R} fill="#fff" />
        <g clipPath={`url(#${clip})`}>
          <rect x="280" y="50" width="120" height="210" fill="#ffcc00" />
          <path d="M280 50 H400 V166 L280 206 Z" fill="#ee1c25" />
          <path d="M280 50 H400 V118 L280 158 Z" fill={INK} />
        </g>
        <path d="M306 222 C304 166 328 100 372 66" {...line} />
        <path d={EAR_R} {...line} />
      </Ear>

      {/* flequillo */}
      <path d="M278 170 C264 156 246 150 226 152 L238 170 L180 180 L218 196 L211 233 C228 206 252 197 278 197 Z" fill="#fff" />
      <path d="M278 170 C264 156 246 150 226 152 L238 170 L180 180 L218 196 L211 233 C228 206 252 197 278 197" {...line} />

      {/* hocico */}
      <path d={MUZZLE} {...shape} />
      <path d="M114 366 Q122 372 121 386" {...line} />
      <ellipse cx="163" cy="373" rx="13" ry="10" transform="rotate(-25 163 373)" fill={INK} />
      <Mouth mood={mood} />

      {/* ojo */}
      <g className={blink ? "eyes-blink" : undefined} style={{ transformOrigin: "244px 294px" }}><Eye mood={mood} /></g>
      {BROW[mood] && <path d={BROW[mood]} {...line} strokeWidth={10} />}
      {mood === "sad" && <path d="M238 320 q-16 28 0 42 q16 -14 0 -42z" fill="#4aa8e8" />}
      {mood === "sleepy" && <text x="70" y="250" fontSize="72" fontWeight="900" fill="#8b93a8">z</text>}
      </g>
    </svg>
  );
}
