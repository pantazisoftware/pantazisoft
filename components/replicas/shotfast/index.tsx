/* eslint-disable @next/next/no-img-element -- small decorative stills inside
   a scaled replica; next/image's sizing and lazy loading would only get in
   the way, as in the Memo and Bookify replicas. */
import type { ComponentType, CSSProperties, ReactNode } from "react";
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  Layers,
  MessageSquare,
  ScanEye,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { cn } from "../bookify/cn";
import { d } from "../frames";
import "./scope.css";

/*
 * ShotFast, one replica per feature in the order of `features` in the copy.
 *
 * Each is a piece of ShotFast's editor, redrawn from its codebase
 * (~/coding/shoot/src): the Frame tab's Mockup tiles and device colours
 * (editor/panels/cards.tsx), the Zoom & orbit card with its pad and angle
 * presets (OrbitCard.tsx), the canvas with a background, caption and
 * watermark, the App Store slide strip and store/size toolbar
 * (editor/appstore), Studio's layers (studio, LayersCard.tsx), the empty
 * canvas's drop prompt, the Export card (ExportCard.tsx: Format, Scale,
 * Download, Copy image) and an MCP session using its render_image tool
 * (worker/routes/mcp.ts). Labels are ShotFast's own. The screenshots in the
 * frames are real ones (a VayaMail page, Remoto's iPhone screens), as a
 * ShotFast user would drop in. Drawn inside `.sf` for ShotFast's dark glass
 * palette; rp-* classes add the motion.
 */

const IMG = {
  site: "/replicas/shotfast/site.webp",
  touchpad: "/replicas/shotfast/touchpad.webp",
  shortcuts: "/replicas/shotfast/shortcuts.webp",
  keyboard: "/replicas/shotfast/keyboard.webp",
  pairing: "/replicas/shotfast/pairing.webp",
};

function Scene({ children }: { children: ReactNode }) {
  return <div className="sf absolute inset-0">{children}</div>;
}

/** A phone frame as ShotFast renders it: black bezel, island, the screen. */
function PhoneShot({ src, w, className, style }: { src: string; w: number; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={cn("relative shrink-0 rounded-[18%/8.4%] bg-[#141416] p-[3.2%] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.6)] ring-1 ring-white/15", className)}
      style={{ width: w, ...style }}
    >
      <img src={src} alt="" className="block w-full rounded-[15%/7%]" />
      <span className="absolute top-[3.6%] left-1/2 h-[3%] w-[28%] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

/** A browser frame with the dropped screenshot in it. */
function BrowserShot({ w, dark = false, children }: { w: number; dark?: boolean; children?: ReactNode }) {
  return (
    <div
      className={cn("overflow-hidden rounded-[9px] shadow-[0_24px_50px_-16px_rgb(0_0_0/0.65)] ring-1", dark ? "bg-[#1c1c1f] ring-white/10" : "bg-[#f4f4f5] ring-black/10")}
      style={{ width: w }}
    >
      <div className="flex h-[15px] items-center gap-[3px] px-[7px]">
        <span className="size-[5px] rounded-full bg-[#ff5f57]" />
        <span className="size-[5px] rounded-full bg-[#febc2e]" />
        <span className="size-[5px] rounded-full bg-[#28c840]" />
        <span className={cn("mx-auto -translate-x-[8px] rounded-[3px] px-[8px] text-[5.5px]", dark ? "bg-white/10 text-white/50" : "bg-black/5 text-black/45")}>
          vayamail.com
        </span>
      </div>
      <div className="relative">
        <img src={IMG.site} alt="" className="block w-full" />
        {children}
      </div>
    </div>
  );
}

function Tile({ label, sel, pro, children, style }: { label: string; sel?: boolean; pro?: boolean; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className={cn("sf-tile relative flex flex-col items-center justify-end gap-[5px] px-1 pt-2 pb-[6px]", sel && "sf-sel")} style={style}>
      {pro ? <span className="sf-pro absolute top-[4px] right-[4px]">PRO</span> : null}
      <div className="flex h-[22px] items-center">{children}</div>
      <span className="text-[9px] text-(--sf-ink-2)">{label}</span>
    </div>
  );
}

// ─── 1 · Device and browser frames ───────────────────────────────────────────

/** The Frame tab: the Mockup tiles with Phone picked, the device colours,
 *  and the phone it puts on the canvas. */
function Frames() {
  const swatches = [
    ["Black", "#1a1a1c"],
    ["Silver", "#d9d9de"],
    ["Titan", "#8e8a83"],
    ["White", "#f5f5f5"],
    ["Clay", "#e9dfcf"],
  ];
  return (
    <Scene>
      <div className="sf-stage rp-fill">
        <div className="sf-panel absolute top-[14px] bottom-[14px] left-[14px] flex w-[188px] flex-col gap-2 p-2">
          <span className="sf-label px-1.5 pt-1">Mockup</span>
          <div className="grid grid-cols-3 gap-1.5">
            <Tile label="None" style={d(0.1)}>
              <span className="h-[16px] w-[24px] rounded-[3px] bg-white/25" />
            </Tile>
            <Tile label="Glass">
              <span className="h-[16px] w-[24px] rounded-[4px] border-2 border-white/40 bg-white/10" />
            </Tile>
            <Tile label="Browser">
              <span className="h-[16px] w-[26px] rounded-[3px] bg-white pt-[2px] pl-[2px]">
                <span className="flex gap-[1.5px]">
                  <span className="size-[2.5px] rounded-full bg-[#ff5f57]" />
                  <span className="size-[2.5px] rounded-full bg-[#febc2e]" />
                  <span className="size-[2.5px] rounded-full bg-[#28c840]" />
                </span>
              </span>
            </Tile>
            <Tile label="Dark">
              <span className="h-[16px] w-[26px] rounded-[3px] bg-[#2a2a2e] pt-[2px] pl-[2px]">
                <span className="flex gap-[1.5px]">
                  <span className="size-[2.5px] rounded-full bg-[#ff5f57]" />
                  <span className="size-[2.5px] rounded-full bg-[#febc2e]" />
                  <span className="size-[2.5px] rounded-full bg-[#28c840]" />
                </span>
              </span>
            </Tile>
            <Tile label="Phone" sel>
              <span className="h-[22px] w-[12px] rounded-[3px] border-[1.5px] border-white/80 bg-white/20" />
            </Tile>
            <Tile label="More" pro>
              <span className="grid grid-cols-2 gap-[2px]">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="size-[6px] rounded-[1.5px] border border-white/60" />
                ))}
              </span>
            </Tile>
          </div>
          <div className="sf-card mt-1 grid grid-cols-5 gap-1 p-1.5">
            {swatches.map(([name, hex], i) => (
              <span key={name} className={cn("flex flex-col items-center gap-1 rounded-[7px] py-1", i === 0 && "sf-sel")}>
                <span className="rp-pop size-[13px] rounded-full ring-1 ring-white/30" style={d(0.5 + i * 0.12, { background: hex })} />
                <span className="text-[7.5px] text-(--sf-ink-2)">{name}</span>
              </span>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between px-1.5 pb-1 text-[9.5px] text-(--sf-ink-2)">
            Clean status bar
            <span className="relative h-[13px] w-[22px] rounded-full bg-(--sf-accent)">
              <span className="absolute top-[2px] right-[2px] size-[9px] rounded-full bg-white" />
            </span>
          </div>
        </div>
        <div className="absolute top-[14px] right-[14px] bottom-[14px] left-[214px] overflow-hidden rounded-[18px] bg-[linear-gradient(160deg,#4a74ff,#2d5bff_55%,#1c3fd0)]">
          <div className="absolute top-[22px] right-0 left-0 flex justify-center">
            <PhoneShot src={IMG.touchpad} w={92} className="rp-in" style={d(0.3)} />
          </div>
        </div>
      </div>
    </Scene>
  );
}

// ─── 2 · Real 3D angles ──────────────────────────────────────────────────────

/** Zoom & orbit: the pad with the shot's angle, and the angle presets. */
function Angles() {
  const presets = ["Front", "Left 25°", "Right 25°", "Top-down 35°", "Hero", "Isometric L"];
  return (
    <Scene>
      <div className="sf-stage rp-fill">
        <div className="absolute top-[14px] bottom-[14px] left-[14px] w-[222px] overflow-hidden rounded-[18px] bg-[linear-gradient(150deg,#1a2a6b,#2d5bff)] [perspective:700px]">
          <div className="sf-orbit absolute top-[44px] left-[22px]">
            <BrowserShot w={178} />
          </div>
        </div>
        <div className="sf-panel absolute top-[14px] right-[14px] bottom-[14px] flex w-[160px] flex-col gap-2 p-2">
          <span className="sf-label px-1 pt-1">Zoom &amp; orbit</span>
          <div className="relative h-[104px] overflow-hidden rounded-[10px] bg-(--sf-inset) bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:16px_16px]">
            <span className="absolute top-0 bottom-0 left-1/2 w-px bg-white/20" />
            <span className="absolute top-1/2 right-0 left-0 h-px bg-white/20" />
            <span className="absolute top-[3px] left-1/2 -translate-x-1/2 text-[7px] text-white/50">N</span>
            <span className="absolute bottom-[3px] left-1/2 -translate-x-1/2 text-[7px] text-white/50">S</span>
            <span className="absolute top-1/2 left-[4px] -translate-y-1/2 text-[7px] text-white/50">W</span>
            <span className="absolute top-1/2 right-[4px] -translate-y-1/2 text-[7px] text-white/50">E</span>
            <span className="sf-orbit-dot absolute size-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgb(255_255_255/0.15)]" />
            <span className="sf-mono absolute right-[5px] bottom-[3px] text-[7px] text-white/50">18° · −22°</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {presets.map((p, i) => (
              <span key={p} className={cn("sf-tile py-[7px] text-center text-[9px] text-(--sf-ink-2)", i === 4 && "sf-sel text-(--sf-ink)")}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}

// ─── 3 · Backgrounds, captions and watermarks ────────────────────────────────

const BACKGROUNDS = [
  "linear-gradient(135deg,#ff7a59,#ff3d77)",
  "linear-gradient(135deg,#4a74ff,#1c3fd0)",
  "linear-gradient(135deg,#22c1a3,#0f7a8c)",
  "linear-gradient(135deg,#ffd36e,#ff8a3d)",
  "linear-gradient(135deg,#a07bff,#5b3cf0)",
];

/** The canvas with a gradient background, a headline above the shot and a
 *  watermark in the corner; the Scene tab's backgrounds float beside it. */
function Look() {
  return (
    <Scene>
      <div className="rp-fill" style={{ background: BACKGROUNDS[0] }}>
        <p className="rp-type absolute top-[26px] left-0 m-0 w-full text-center text-[21px] font-bold tracking-[-0.02em] whitespace-pre text-white" style={d(0.2, { "--steps": 26 })}>
          Move your email in minutes
        </p>
        <p className="rp-in absolute top-[58px] m-0 w-full text-center text-[10.5px] text-white/85" style={d(1.2)}>
          Every folder, original dates and read status.
        </p>
        <div className="rp-in absolute top-[88px] left-[58px]" style={d(0.6)}>
          <BrowserShot w={300} />
        </div>
        <span className="rp-pop absolute right-[14px] bottom-[12px] flex items-center gap-1 rounded-full bg-black/25 px-2 py-[3px] text-[8.5px] font-medium text-white backdrop-blur" style={d(1.6)}>
          vayamail.com
        </span>
      </div>
      <div className="rp-slide rp-lift absolute top-[110px] left-[10px] flex flex-col gap-[7px] rounded-[16px] bg-[#18181c] p-[7px]" style={d(1, { "--from-x": "-14px" })}>
        {BACKGROUNDS.map((bg, i) => (
          <span key={bg} className={cn("size-[22px] rounded-[7px]", i === 0 && "ring-2 ring-white ring-offset-2 ring-offset-[#18181c]")} style={{ background: bg }} />
        ))}
      </div>
    </Scene>
  );
}

// ─── 4 · App Store and Google Play sets ──────────────────────────────────────

const SLIDES = [
  { title: "Your TV in your pocket", bg: "linear-gradient(170deg,#4a74ff,#1c3fd0)", img: IMG.touchpad },
  { title: "Every app one tap away", bg: "linear-gradient(170deg,#a07bff,#5b3cf0)", img: IMG.shortcuts },
  { title: "Type without the remote", bg: "linear-gradient(170deg,#ff8a5c,#ff4d4d)", img: IMG.keyboard },
  { title: "Pairs in seconds", bg: "linear-gradient(170deg,#2fd0a0,#0f8a74)", img: IMG.pairing },
];

/** App Store mode: the set of slides, and the toolbar's stores and sizes. */
function StoreSet() {
  return (
    <Scene>
      <div className="sf-stage rp-fill">
        <div className="absolute top-[26px] right-0 left-0 flex justify-center gap-[10px]">
          {SLIDES.map((s, i) => (
            <div
              key={s.title}
              className={cn("rp-in relative h-[176px] w-[86px] overflow-hidden rounded-[9px]", i === 0 && "ring-2 ring-white/80 ring-offset-[3px] ring-offset-[#0a0a0c]")}
              style={d(0.15 + i * 0.2, { background: s.bg })}
            >
              <p className="m-0 px-[6px] pt-[9px] text-center text-[9px] leading-[1.15] font-bold text-white">{s.title}</p>
              <PhoneShot src={s.img} w={62} className="absolute top-[42px] left-1/2 -translate-x-1/2" />
            </div>
          ))}
        </div>
        <div className="absolute right-[14px] bottom-[12px] left-[14px] flex items-center justify-between gap-2">
          <div className="sf-card flex gap-[2px] rounded-[12px] p-[3px] text-[8.5px] whitespace-nowrap">
            {["App Store", "Mac App Store", "Google Play"].map((t, i) => (
              <span key={t} className={cn("rounded-[9px] px-1.5 py-[5px] text-(--sf-ink-2)", i === 0 && "sf-sel text-(--sf-ink)")}>
                {t}
              </span>
            ))}
          </div>
          <div className="sf-card flex items-center gap-[2px] rounded-[12px] p-[3px] text-[8.5px] whitespace-nowrap">
            {["6.9″", "6.3″", "6.5″"].map((t, i) => (
              <span key={t} className={cn("rounded-[9px] px-1.5 py-[5px] text-(--sf-ink-2)", i === 0 && "sf-sel text-(--sf-ink)")}>
                {t}
              </span>
            ))}
            <span className="flex items-center gap-1 px-1.5 text-(--sf-ink-2)">
              iPad 13″ <span className="sf-pro">PRO</span>
            </span>
          </div>
        </div>
      </div>
      <span
        className="rp-pop rp-lift absolute top-[12px] right-[14px] flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-[#0a0a0c]"
        style={d(1.4)}
      >
        <Download className="size-3" aria-hidden="true" />
        EN · DE · FR · ES, one .zip
      </span>
    </Scene>
  );
}

// ─── 5 · Studio for page captures ────────────────────────────────────────────

/* The page capture's own hero card, at its place in the screenshot
   (fractions of the 960 × 600 image), lifted off the page. */
const LIFT = { x: 0.547, y: 0.177, w: 0.347, h: 0.363 };
const PAGE_W = 262;
const PAGE_H = (PAGE_W * 600) / 960;

/** Studio: the layers, and the capture with a card lifted off it, a
 *  numbered callout and a redaction over the address field. */
function Studio() {
  const layers = [
    { icon: Layers, name: "Card", meta: "lifted 24 px" },
    { icon: MessageSquare, name: "Callout 1", meta: "Live progress" },
    { icon: ScanEye, name: "Redaction", meta: "blur" },
  ];
  return (
    <Scene>
      <div className="sf-stage rp-fill">
        <div className="sf-panel absolute top-[14px] bottom-[14px] left-[14px] flex w-[112px] flex-col gap-1.5 p-2">
          <span className="sf-label px-1 pt-1">Layers · 3</span>
          {layers.map((l, i) => (
            <span key={l.name} className={cn("rp-in sf-tile flex items-center gap-1.5 px-1.5 py-[6px]", i === 0 && "sf-sel")} style={d(1 + i * 0.5)}>
              <l.icon className="size-3 shrink-0 text-(--sf-ink-2)" aria-hidden="true" />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[9px] text-(--sf-ink)">{l.name}</span>
                <span className="truncate text-[7.5px] text-(--sf-ink-3)">{l.meta}</span>
              </span>
            </span>
          ))}
        </div>
        <div className="absolute top-[14px] right-[14px] bottom-[14px] left-[136px] overflow-hidden rounded-[18px] bg-[linear-gradient(150deg,#1d2440,#0f1220)]">
          <div className="absolute top-[34px] left-[3px]">
            <div className="relative" style={{ width: PAGE_W }}>
              <BrowserShot w={PAGE_W} dark>
                <span
                  className="absolute rounded-[3px] bg-white/30 backdrop-blur-[3px]"
                  style={{ left: PAGE_W * 0.165, top: PAGE_H * 0.69, width: PAGE_W * 0.31, height: PAGE_H * 0.065 }}
                />
                <span className="absolute rounded-[3px] bg-black/50" style={{ left: PAGE_W * LIFT.x, top: PAGE_H * LIFT.y, width: PAGE_W * LIFT.w, height: PAGE_H * LIFT.h }} />
                <span
                  className="rp-slide absolute rounded-[5px] shadow-[0_22px_36px_-10px_rgb(0_0_0/0.75)] ring-1 ring-white/30"
                  style={d(0.6, {
                    left: PAGE_W * LIFT.x - 10,
                    top: PAGE_H * LIFT.y - 16,
                    width: PAGE_W * LIFT.w * 1.12,
                    height: PAGE_H * LIFT.h * 1.12,
                    backgroundImage: `url(${IMG.site})`,
                    backgroundSize: `${PAGE_W * 1.12}px ${PAGE_H * 1.12}px`,
                    backgroundPosition: `${-PAGE_W * LIFT.x * 1.12}px ${-PAGE_H * LIFT.y * 1.12}px`,
                    "--from-x": "10px",
                    "--from-y": "16px",
                  })}
                />
              </BrowserShot>
            </div>
          </div>
          <span className="rp-pop absolute top-[156px] left-[140px] flex items-center gap-1 rounded-full bg-(--sf-accent) py-[3px] pr-2 pl-[3px] text-[8.5px] font-semibold whitespace-nowrap text-white shadow-lg" style={d(1.6)}>
            <span className="grid size-[13px] place-items-center rounded-full bg-white text-[8px] text-(--sf-accent)">1</span>
            Live progress
          </span>
        </div>
      </div>
    </Scene>
  );
}

// ─── 6 · Private by design ───────────────────────────────────────────────────

/** The empty canvas: the drop prompt, and the promise under it. */
function Private() {
  return (
    <Scene>
      <div className="sf-stage rp-fill">
        <div className="absolute inset-[16px] rounded-[20px] bg-[linear-gradient(160deg,#4a74ff,#2d5bff)] p-[22px]">
          <div className="h-full rounded-[10px] bg-[#1c1c1f] p-4 ring-2 ring-white/40">
            <div className="h-[14px] w-[44%] rounded-[3px] bg-white/8" />
            <div className="mt-2 h-[44px] rounded-[4px] bg-white/6" />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="h-[48px] rounded-[4px] bg-white/6" />
              <div className="h-[48px] rounded-[4px] bg-white/6" />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 grid place-items-center">
        <div className="rp-in flex w-[210px] flex-col items-center gap-[7px] rounded-[16px] bg-[#232327]/95 px-4 py-4 text-center ring-1 ring-white/10" style={d(0.2)}>
          <ImagePlus className="size-5 text-white/70" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold">Drop, paste or pick a screenshot</span>
          <span className="text-[9.5px] text-(--sf-ink-2)">⌘V anywhere · it never leaves your device</span>
          <span className="rp-press mt-1 flex items-center gap-1.5 rounded-[9px] bg-white px-3 py-[6px] text-[10.5px] font-semibold text-[#0a0a0c]" style={d(1.2)}>
            <Upload className="size-3" aria-hidden="true" />
            Choose image
          </span>
        </div>
        </div>
      </div>
      <span
        className="rp-pop rp-lift absolute right-[18px] bottom-[16px] flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10.5px] font-semibold text-[#0a0a0c]"
        style={d(1.8)}
      >
        <ShieldCheck className="size-3.5 text-(--sf-ok)" aria-hidden="true" />
        Processed in your browser
      </span>
    </Scene>
  );
}

// ─── 7 · Sharp exports ───────────────────────────────────────────────────────

function Seg({ items, sel, pro = [] }: { items: string[]; sel: number; pro?: number[] }) {
  return (
    <div className="grid rounded-[10px] bg-(--sf-inset) p-[3px]" style={{ gridTemplateColumns: `repeat(${items.length},1fr)` }}>
      {items.map((t, i) => (
        <span key={t} className={cn("flex items-center justify-center gap-1 rounded-[7px] py-[6px] text-[10.5px] text-(--sf-ink-2)", i === sel && "sf-sel text-(--sf-ink)")}>
          {t}
          {pro.includes(i) ? <span className="sf-pro">PRO</span> : null}
        </span>
      ))}
    </div>
  );
}

/** ExportCard.tsx: Format, Scale, the size it makes, Download and Copy image. */
function Export() {
  return (
    <Scene>
      <div className="sf-stage rp-fill">
        <div className="absolute top-[22px] left-[22px] h-[170px] w-[200px] overflow-hidden rounded-[14px] bg-[linear-gradient(150deg,#ff7a59,#ff3d77)] p-4 opacity-60">
          <BrowserShot w={168} />
        </div>
        <div className="sf-panel rp-in absolute top-[14px] right-[14px] bottom-[14px] flex w-[200px] flex-col gap-2.5 p-3" style={d(0.1)}>
          <span className="text-[13px] font-semibold">Export</span>
          <span className="sf-label">Format</span>
          <Seg items={["PNG", "JPG", "WebP"]} sel={0} />
          <span className="sf-label">Scale</span>
          <Seg items={["1×", "2×", "4×"]} sel={2} pro={[1, 2]} />
          <span className="sf-mono text-[9.5px] text-(--sf-ink-2)">
            <span className="rp-count" style={d(0.4, { "--to": 5760 })} /> × 3600 px
          </span>
          <span className="rp-press mt-auto flex items-center justify-center gap-1.5 rounded-[11px] bg-(--sf-accent) py-[9px] text-[11px] font-semibold text-white" style={d(1.2)}>
            <Download className="size-3.5" aria-hidden="true" />
            Download (⌘S)
          </span>
          <span className="sf-card flex items-center justify-center gap-1.5 rounded-[11px] py-[8px] text-[11px]">
            <Copy className="size-3.5" aria-hidden="true" />
            Copy image (⌘C)
          </span>
        </div>
      </div>
      <span
        className="rp-pop rp-lift absolute bottom-[22px] left-[40px] flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10.5px] font-semibold text-[#0a0a0c]"
        style={d(2.2)}
      >
        <Check className="size-3.5 text-(--sf-ok)" aria-hidden="true" />
        Copied to clipboard
      </span>
    </Scene>
  );
}

// ─── 8 · MCP server for AI agents ────────────────────────────────────────────

/** An agent session: the ask, the render_image call, the image back. */
function Mcp() {
  return (
    <Scene>
      <div className="rp-fill flex flex-col gap-2.5 bg-[#141416] p-4">
        <div className="rp-in ml-auto max-w-[300px] rounded-[14px] rounded-br-[4px] bg-[#2a2a2e] px-3 py-2 text-[11px] leading-snug" style={d(0.1)}>
          Turn this screenshot of vayamail.com into a dramatic 16:9 hero for an X post.
        </div>
        <div className="rp-in sf-card sf-mono flex flex-col gap-[3px] rounded-[10px] px-3 py-2 text-[9px] text-(--sf-ink-2)" style={d(0.8)}>
          <span className="text-(--sf-ink)">
            <span className="text-(--sf-accent-light)">shotfast</span> · render_image
          </span>
          <span>{'{ preset: "hero", ratio: "16:9",'}</span>
          <span>{'  caption: "Move your email in minutes" }'}</span>
        </div>
        <div className="rp-pop relative h-[128px] overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,#5b3cf0,#2d5bff_55%,#1fb6ff)] [perspective:600px]" style={d(1.6)}>
          <p className="absolute top-[12px] left-[14px] m-0 w-[110px] text-[13px] leading-tight font-bold text-white">Move your email in minutes</p>
          <div className="absolute top-[18px] left-[132px] [transform:rotateX(18deg)_rotateY(-24deg)_rotateZ(4deg)]">
            <BrowserShot w={210} />
          </div>
        </div>
      </div>
    </Scene>
  );
}

export const shotfastReplicas: ComponentType[] = [
  Frames,
  Angles,
  Look,
  StoreSet,
  Studio,
  Private,
  Export,
  Mcp,
];
