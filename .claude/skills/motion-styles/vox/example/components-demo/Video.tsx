// Demo từng component vox cho Vox Style Book (không phải mẫu thiết kế). Khung 1080×1080, mỗi demo 2 s, chụp ở DEMOS[i].cap.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  LOOKS, LookScene, VoxLookProvider, LookBg, CameraRig, CamLayer, Cutout, PhotoBacker, HaloDisc, BrushBlob, WordByWord, TypeOn,
  TapeLabel, HandDrawnMark, Highlighter, CalloutBox, RedString, Stamp, ColorCard, BlobReveal, PushTransition, TearReveal,
  ColorWipe, FlyThrough, JumpZoom, BlurCut, WhipCut, useVoxT, seg, archiveFor, VoxLook,
} from "./vox";
import { useLookFonts } from "./vox/fonts";

export const SEG = 2;
const P = (f: string) => `assets/raw/${f}`;
const L10 = LOOKS["vox-10"], L08 = LOOKS["vox-08"], L09 = LOOKS["vox-09"];

const Lbl: React.FC<{ text: string; dark?: boolean }> = ({ text, dark }) => {
  const F = useLookFonts();
  return <div style={{ position: "absolute", left: 48, bottom: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 30, color: dark ? "#F0EADF" : "#100808", opacity: 0.55 }}>{text}</div>;
};
const Head: React.FC<{ text: string; s: number; keys?: number[] }> = ({ text, s, keys = [] }) => (
  <WordByWord text={text} at={s + 0.1} gap={0.12} size={86} keywords={keys} seed={`h${s}`} style={{ position: "absolute", left: 60, top: 70, width: 960 }} />
);
const Photo: React.FC<{ s: number; f?: string; x?: number; y?: number; w?: number; h?: number; kind?: "sticker" | "cut" | "archive" | "card" }> = ({ s, f = "lecornu.jpg", x = 540, y = 600, w = 420, h = 560, kind }) => (
  <><PhotoBacker x={x} y={y} r={Math.min(w, h) * 0.62} at={s + 0.05} seed={`pb${s}${f}`} />
    <Cutout src={P(f)} x={x} y={y} w={w} h={h} kind={kind} enter={{ type: "pop", at: s + 0.1 }} seed={`c${s}${f}`} /></>
);
const Scene: React.FC<{ look?: VoxLook; children: React.ReactNode; split?: boolean }> = ({ look = L10, children, split }) => (
  <LookScene look={look} split={split}>{children}</LookScene>
);
// cảnh A / B dùng cho chuyển cảnh
const A: React.FC<{ s: number }> = ({ s }) => <Scene><Photo s={s - 1} f="reims.jpg" w={760} h={530} /><Head text="Scene A" s={s - 1} /></Scene>;
const B: React.FC<{ s: number }> = ({ s }) => <Scene look={{ ...L10, bg: { kind: "kraft", color: "#CEBFA3" } }}><Photo s={s - 1} f="paris5nov.jpg" w={420} h={630} /><Head text="Scene B" s={s - 1} keys={[1]} /></Scene>;

const Counter: React.FC<{ s: number }> = ({ s }) => {
  const t = useVoxT(); const F = useLookFonts();
  const k = seg(t, s + 0.2, 1.1, "out");
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 420, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 200, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{Math.round(575000 * k).toLocaleString("en-US")}</div>;
};
const RedTag: React.FC<{ text: string; x: number; y: number; at: number; rot: number }> = ({ text, x, y, at, rot }) => {
  const t = useVoxT(); const F = useLookFonts();
  if (t < at) return null;
  const p = Math.min(1, (t - at) / 0.18);
  return <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * p})`, transformOrigin: "0 50%", background: "#E02030", color: "#F0EADF", fontFamily: F.sans, fontWeight: 900, fontSize: 96, padding: "10px 28px", boxShadow: "4px 6px 10px rgba(40,30,20,.3)" }}>{text}</div>;
};
const Three: React.FC = () => (
  <AbsoluteFill>
    {[L10, { ...L10, bg: { kind: "kraft" as const, color: "#CEBFA3" } }, L08, archiveFor(L09, 0), archiveFor(L09, 1), { ...L10, bg: { kind: "charcoal" as const, color: "#181718" }, dark: true }].map((l, i) => (
      <div key={i} style={{ position: "absolute", left: (i % 3) * 360, top: Math.floor(i / 3) * 540, width: 360, height: 540, overflow: "hidden" }}>
        <VoxLookProvider look={l}><div style={{ position: "absolute", inset: 0, width: 1080, height: 1080 }}><LookBg split={l.id === "vox-08"} /></div></VoxLookProvider>
        <div style={{ position: "absolute", left: 16, bottom: 14, fontFamily: "Courier New", fontWeight: 700, fontSize: 22, color: l.dark ? "#F0EADF" : "#100808" }}>{["paper", "kraft", "flat (08)", "archive", "archive tối", "charcoal"][i]}</div>
      </div>
    ))}
  </AbsoluteFill>
);

type Demo = { id: string; cap: number; el: (s: number) => React.ReactNode };
export const DEMOS: Demo[] = [
  { id: "LookScene", cap: 1.7, el: (s) => <Scene look={L08} split><Photo s={s} kind="cut" /><Head text="One look per scene" s={s} keys={[3]} /><Lbl text="LookScene · vox-08" /></Scene> },
  { id: "LookBg", cap: 1.0, el: () => <Three /> },
  { id: "ArchiveOverlay", cap: 1.7, el: (s) => <Scene look={archiveFor(L09, 1)}><Photo s={s} f="paris5nov.jpg" w={420} h={630} /><Head text="Archive screen" s={s} keys={[1]} /><Lbl text="ArchiveOverlay · vox-09" dark /></Scene> },
  { id: "CameraRig", cap: 1.5, el: (s) => <Scene><CameraRig keys={[{ t: s, s: 1, x: 540, y: 540 }, { t: s + 1.6, s: 1.6, x: 640, y: 560 }]} layered>
      <CamLayer depth={0.6}><ColorCard x={60} y={700} w={420} h={300} color="#CEBFA3" rotate={-4} /></CamLayer>
      <CamLayer depth={1}><Photo s={s - 1} f="reims.jpg" w={760} h={530} y={540} /></CamLayer>
      <CamLayer depth={1.3}><TapeLabel text="ZOOM 1.6x" x={760} y={300} at={s - 1} size={40} /></CamLayer></CameraRig><Lbl text="CameraRig · parallax" /></Scene> },
  { id: "Cutout", cap: 1.6, el: (s) => <Scene>{(["sticker", "cut", "archive", "card"] as const).map((k, i) => (
      <React.Fragment key={k}><Cutout src={P("lecornu.jpg")} x={150 + i * 260} y={500} w={210} h={280} kind={k} enter={{ type: "pop", at: s + 0.1 + i * 0.1 }} seed={`k${k}`} />
        <div style={{ position: "absolute", left: 50 + i * 260, width: 200, top: 680, textAlign: "center", fontFamily: "Courier New", fontWeight: 700, fontSize: 26 }}>{k}</div></React.Fragment>))}
      <Lbl text="Cutout · 4 kiểu ảnh" /></Scene> },
  { id: "PhotoBacker", cap: 1.6, el: (s) => <Scene><HaloDisc x={300} y={560} r={210} at={s + 0.05} /><Cutout src={P("lecornu.jpg")} x={300} y={570} w={300} h={400} enter={{ type: "pop", at: s + 0.1 }} />
      <BrushBlob x={780} y={560} r={210} at={s + 0.2} /><Cutout src={P("paris5nov.jpg")} x={780} y={570} w={300} h={450} enter={{ type: "pop", at: s + 0.25 }} />
      <Lbl text="HaloDisc · BrushBlob" /></Scene> },
  { id: "WordByWord", cap: 1.7, el: (s) => <Scene><WordByWord text="Brush keyword" at={s + 0.1} gap={0.15} size={100} keywords={[1]} style={{ position: "absolute", left: 60, top: 140, width: 960 }} />
      <VoxLookProvider look={L08}><WordByWord text="Color keyword" at={s + 0.4} gap={0.15} size={100} keywords={[1]} style={{ position: "absolute", left: 60, top: 420, width: 960 }} /></VoxLookProvider>
      <VoxLookProvider look={L09}><WordByWord text="Serif keyword" at={s + 0.7} gap={0.15} size={100} keywords={[1]} style={{ position: "absolute", left: 60, top: 700, width: 960 }} /></VoxLookProvider>
      <Lbl text="WordByWord · 3 kênh nhấn" /></Scene> },
  { id: "TypeOn", cap: 1.9, el: (s) => <Scene><TypeOn text="4 November 2026" at={s + 0.1} cps={14} size={84} cursor style={{ position: "absolute", left: 80, top: 420 }} /><Lbl text="TypeOn · gõ có con trỏ" /></Scene> },
  { id: "TapeLabel", cap: 1.9, el: (s) => <Scene><Photo s={s - 1} f="reims.jpg" w={860} h={600} y={560} />
      <TapeLabel text="OVERCROWDED CLASSES" x={460} y={380} at={s + 0.1} size={52} rotate={-4} /><TapeLabel text="MISSING TEACHERS" x={640} y={620} at={s + 0.6} size={52} rotate={3} /><Lbl text="TapeLabel" /></Scene> },
  { id: "HandDrawnMark", cap: 1.8, el: (s) => <Scene><Photo s={s - 1} f="paris5nov.jpg" w={420} h={630} x={330} y={560} />
      <HandDrawnMark kind="circle" box={{ x: 150, y: 260, w: 360, h: 620 }} at={s + 0.1} seed="d1" />
      <HandDrawnMark kind="x" box={{ x: 680, y: 260, w: 220, h: 200 }} at={s + 0.6} seed="d2" />
      <HandDrawnMark kind="arrow" box={{ x: 620, y: 620, w: 300, h: 200 }} at={s + 1.0} seed="d3" /><Lbl text="HandDrawnMark · khoanh / X / mũi tên" /></Scene> },
  { id: "Highlighter", cap: 1.7, el: (s) => {
      const Doc: React.FC = () => { const F = useLookFonts(); return (
        <div style={{ position: "absolute", left: 120, top: 280, width: 840, padding: "50px 56px", background: "#F4F0E8", transform: "rotate(-6deg)", boxShadow: "0 10px 30px rgba(0,0,0,.25)", fontFamily: F.sans, fontWeight: 600, fontSize: 40, lineHeight: 1.5 }}>
          <div>The National Assembly</div><div><Highlighter at={s + 0.3}>rejected the 2027 budget</Highlighter></div><div>on 4 November.</div></div>); };
      return <Scene><Doc /><Lbl text="Highlighter · vệt dạ quang" /></Scene>; } },
  { id: "CalloutBox", cap: 1.8, el: (s) => <Scene><Photo s={s - 1} f="lecornu.jpg" x={360} y={600} /><CalloutBox anchor={[380, 420]} box={[600, 300]} text="Prime Minister" at={s + 0.2} size={48} /><Lbl text="CalloutBox" /></Scene> },
  { id: "RedString", cap: 1.9, el: (s) => <Scene>
      <Cutout src={P("lecornu.jpg")} x={240} y={300} w={240} h={320} enter={{ type: "none", at: 0 }} />
      <Cutout src={P("paris5nov.jpg")} x={820} y={340} w={240} h={360} enter={{ type: "none", at: 0 }} />
      <Cutout src={P("hemicycle.jpg")} x={540} y={790} w={380} h={285} enter={{ type: "none", at: 0 }} />
      <RedString points={[[240, 200], [820, 220], [540, 700], [240, 200]]} at={s + 0.2} segDur={0.4} /><Lbl text="RedString · dây đỏ" /></Scene> },
  { id: "Stamp", cap: 1.6, el: (s) => <Scene><div style={{ position: "absolute", left: 180, top: 260, width: 720, height: 480, background: "#F4F0E8", transform: "rotate(-5deg)", boxShadow: "0 10px 30px rgba(0,0,0,.25)" }} />
      <Stamp text="Rejected" x={540} y={500} at={s + 0.5} size={120} rotate={-12} /><Lbl text="Stamp · con dấu" /></Scene> },
  { id: "Counter", cap: 1.8, el: (s) => <Scene><Counter s={s} /><Lbl text="Counter · số đếm" /></Scene> },
  { id: "ColorCard", cap: 1.6, el: (s) => <Scene><Photo s={s - 1} f="paris17_37.jpg" w={700} h={466} x={400} y={560} />
      <RedTag text="FUEL" x={600} y={330} at={s + 0.1} rot={-4} /><RedTag text="RENT" x={640} y={500} at={s + 0.4} rot={3} /><RedTag text="COST" x={560} y={670} at={s + 0.7} rot={-2} /><Lbl text="ColorCard · RedTag" /></Scene> },
  { id: "BlobReveal", cap: 0.13, el: (s) => <BlobReveal at={s} from={<A s={s} />} to={<B s={s} />} cx={0.5} cy={0.55} /> },
  { id: "PushTransition", cap: 0.12, el: (s) => <PushTransition at={s} from={<A s={s} />} to={<B s={s} />} dir="left" dur={0.3} /> },
  { id: "TearReveal", cap: 0.2, el: (s) => <TearReveal at={s} from={<A s={s} />} to={<B s={s} />} dur={0.4} /> },
  { id: "ColorWipe", cap: 0.22, el: (s) => <AbsoluteFill><A s={s} /><ColorWipe at={s} edgeTo={0}><B s={s} /></ColorWipe></AbsoluteFill> },
  { id: "FlyThrough", cap: 0.1, el: (s) => <FlyThrough at={s} layers={[<B s={s} key="b" />, <A s={s} key="a" />]} /> },
  { id: "JumpZoom", cap: 0.85, el: (s) => <Scene look={archiveFor(L09, 0)}><JumpZoom at={s + 0.8} k={1.8} origin="50% 55%"><AbsoluteFill><Photo s={s - 1} f="lecornu.jpg" /><Head text="Jump zoom" s={s - 1} keys={[1]} /></AbsoluteFill></JumpZoom></Scene> },
  { id: "BlurCut", cap: 0.04, el: (s) => <BlurCut at={s} from={<A s={s} />} to={<B s={s} />} /> },
  { id: "WhipCut", cap: -0.03, el: (s) => <WhipCut at={s} from={<A s={s} />} to={<B s={s} />} /> },
  { id: "Ending", cap: 1.7, el: (s) => <Scene><ColorCard x={140} y={180} w={800} h={380} color="#F0C800" rotate={-3}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 250, textAlign: "center", lineHeight: 1.45 }}>2027</div></ColorCard>
      <WordByWord text="The anger isn't gone." at={s + 0.3} gap={0.15} size={90} keywords={[2, 3]} style={{ position: "absolute", left: 90, top: 680, width: 900 }} /><Lbl text="Câu kết · box_lid_pop + drawer_slam" /></Scene> },
];

export const Video: React.FC = () => {
  const t = useVoxT();
  const i = Math.min(DEMOS.length - 1, Math.max(0, Math.floor(t / SEG)));
  const s = i * SEG + 0.05;
  return <AbsoluteFill style={{ background: "#E5E0D7" }}>{DEMOS[i].el(s)}</AbsoluteFill>;
};
