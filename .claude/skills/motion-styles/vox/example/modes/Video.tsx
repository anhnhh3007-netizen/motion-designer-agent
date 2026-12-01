// Bài kiểm 4 chế độ vox (không phải mẫu thiết kế): cùng một nội dung dựng qua vox-08, vox-09, vox-10 và tự do (2 chương),
// mỗi đoạn 3,2 s; nối bằng chuyển cảnh chính của bảng phong cách đoạn sau.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  LOOKS, VoxLook, lookFromJson, archiveFor, LookScene, LookTransition, TRANSITION_TAIL, useVoxT, Cutout, PhotoBacker,
  WordByWord, Stamp, CalloutBox, HandDrawnMark, TypeOn, JumpZoom, useLook,
} from "./vox";
import { useLookFonts } from "./vox/fonts";
import lookJson from "./look.json";

const SEG = 3.2;
const FREE = lookJson as unknown as Parameters<typeof lookFromJson>[0];
const PLAN: { name: string; look: VoxLook }[] = [
  { name: "vox-08", look: LOOKS["vox-08"] },
  { name: "vox-09", look: archiveFor(LOOKS["vox-09"], 0) },
  { name: "vox-09 tối", look: archiveFor(LOOKS["vox-09"], 1) },
  { name: "vox-10", look: LOOKS["vox-10"] },
  { name: "tự do ch.1", look: lookFromJson(FREE, 0) },
];

const Label: React.FC<{ text: string }> = ({ text }) => {
  const F = useLookFonts();
  const L = useLook();
  return <div style={{ position: "absolute", left: 70, top: 1500, fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: L.dark ? L.inkOnDark : L.ink, opacity: 0.6 }}>{text}</div>;
};

const Seg: React.FC<{ s: number; i: number; name: string; look: VoxLook }> = ({ s, i, name, look }) => (
  <LookScene look={look} split={look.id === "vox-08"} id={`s${i}`}>
    <Inner s={s} i={i} name={name} />
  </LookScene>
);
const Inner: React.FC<{ s: number; i: number; name: string }> = ({ s, i, name }) => {
  const L = useLook();
  const F = useLookFonts();
  const body = (
    <AbsoluteFill>
      <PhotoBacker x={540} y={980} r={300} at={s + 0.05} seed={`pb${i}`} />
      <Cutout src={["assets/raw/lecornu.jpg", "assets/raw/paris5nov.jpg", "assets/raw/reims.jpg"][i % 3]} x={540} y={990}
        w={i % 3 === 2 ? 760 : 480} h={i % 3 === 2 ? 530 : 680} enter={{ type: "pop", at: s + 0.1 }} seed={`c${i}`} />
      <TypeOn text="4 November 2026" at={s + 0.2} size={44} font={F.serif} style={{ position: "absolute", left: 70, top: 400, ...F.serifStyle, fontSize: 52 }} />
      <WordByWord text="The budget was rejected" at={s + 0.5} gap={0.22} size={L.upper ? 104 : 118} keywords={[3]} seed={`w${i}`}
        style={{ position: "absolute", left: 70, top: 480, width: 940 }} />
      {L.dossier && <Stamp text="Rejected" x={700} y={1300} at={s + 1.9} size={70} />}
      {!L.dossier && <HandDrawnMark kind="circle" box={{ x: 300, y: 650, w: 480, h: 680 }} at={s + 1.9} seed={`m${i}`} />}
      <CalloutBox anchor={[560, 900]} box={[600, 1380]} text="Unanimously" at={s + 2.3} size={40} />
      <Label text={`${name} · step ${L.step} · photo ${L.photo} · key ${L.key}`} />
    </AbsoluteFill>
  );
  return L.transitions.includes("jump") ? <JumpZoom at={s + 2.0} k={1.25} origin="50% 55%">{body}</JumpZoom> : body;
};

export const Video: React.FC = () => {
  const t = useVoxT();
  const i = Math.min(PLAN.length - 1, Math.floor(t / SEG));
  const el = (k: number) => <Seg s={k * SEG} i={k} name={PLAN[k].name} look={PLAN[k].look} />;
  const at = i * SEG;
  const kind = PLAN[i].look.transitions[0];
  if (i > 0 && t < at + (TRANSITION_TAIL[kind] ?? 0.5)) {
    return <LookTransition kind={kind} at={at} from={el(i - 1)} to={el(i)} cx={0.5} cy={0.5} color={PLAN[i].look.alert} />;
  }
  return el(i);
};
