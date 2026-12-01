// Camera ảo trên mặt bàn hồ sơ (motion.md §5): ảnh + nhãn + dây đặt trong toạ độ "thế giới" (mặc định bằng khung) nên
// đi cùng ảnh khi zoom/pan. Mọi đoạn ease-out không nảy (mặc định EASE.cam). Hai cách dùng:
//  1) <CameraRig keys>…</CameraRig>: cả cây con là MỘT lớp (như bản cũ).
//  2) <CameraRig keys layered><CamLayer depth={0.6}>…</CamLayer><CamLayer depth={1}>…</CamLayer>…</CameraRig>:
//     parallax nhiều lớp. Lớp `depth` < 1 ở xa (giấy nền, bản đồ: phóng và trôi ít hơn), > 1 ở gần (nhãn, dây, mảnh giấy
//     phía trước: phóng nhanh hơn). Độ phóng của lớp = s^depth. Lớp phóng quá `passFrom` thì mờ dần tới `passTo` rồi tắt:
//     camera "bay xuyên" qua lớp đó (FlyThrough sẽ dựng trên cái này).
import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { EASE, EaseName, clamp01, lerp, useVoxT } from "./vox";

/** Keyframe camera: điểm thế giới (x, y) ở tâm màn hình, độ phóng s. `ease` là easing của đoạn đi TỚI keyframe này. */
export type VoxCamKey = { t: number; s: number; x: number; y: number; ease?: EaseName };

export const voxCamAt = (keys: VoxCamKey[], t: number) => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t < b.t) {
      const e = EASE[b.ease ?? "cam"](clamp01((t - a.t) / (b.t - a.t)));
      return { t, s: lerp(a.s, b.s, e), x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e) };
    }
  }
  return keys[keys.length - 1];
};

/** Ken Burns chậm trên ảnh tĩnh (thay footage phim lưu trữ, P4): độ phóng from → to trong [t0, t1]. */
export const kenBurns = (t: number, t0: number, t1: number, from = 1, to = 1.06) => lerp(from, to, EASE.sin(clamp01((t - t0) / (t1 - t0))));

type Cam = { s: number; x: number; y: number };
const CamCtx = React.createContext<Cam>({ s: 1, x: 0, y: 0 });
/** Camera hiện tại (s, x, y) cho component con cần tự tính (vd FlyThrough, dây đỏ nối giữa hai lớp). */
export const useCam = () => React.useContext(CamCtx);

const camTransform = (c: Cam, W: number, H: number) => `translate(${W / 2 - c.x * c.s}px, ${H / 2 - c.y * c.s}px) scale(${c.s})`;

export const CameraRig: React.FC<{ keys: VoxCamKey[]; layered?: boolean; children: React.ReactNode }> = ({ keys, layered = false, children }) => {
  const t = useVoxT();
  const { width: W, height: H } = useVideoConfig();
  const c = voxCamAt(keys, t);
  return (
    <CamCtx.Provider value={c}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {layered ? children : (
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: camTransform(c, W, H) }}>
            {children}
          </div>
        )}
      </AbsoluteFill>
    </CamCtx.Provider>
  );
};

/** Một lớp parallax trong <CameraRig layered>. depth 1 = lớp thế giới chính. */
export const CamLayer: React.FC<{ depth?: number; passFrom?: number; passTo?: number; children: React.ReactNode }> = ({ depth = 1, passFrom = 3.5, passTo = 5, children }) => {
  const c = useCam();
  const { width: W, height: H } = useVideoConfig();
  const s = Math.pow(Math.max(c.s, 1e-3), depth);
  const x = W / 2 + (c.x - W / 2) * depth, y = H / 2 + (c.y - H / 2) * depth;
  const op = interpolate(s, [passFrom, passTo], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (op <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: camTransform({ s, x, y }, W, H), opacity: op }}>
      {children}
    </div>
  );
};
