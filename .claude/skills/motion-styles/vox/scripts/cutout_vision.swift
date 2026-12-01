// Tách nền chủ thể (người, đồ vật, toà nhà) bằng Vision của macOS 14+ ("nhấc chủ thể"), offline, không cần cài gì.
//
//   swift cutout_vision.swift <ảnh vào> <png ra> [--all | --largest | --index N] [--list] [--pad 0.03]
//
//   --all      (mặc định) giữ mọi chủ thể Vision tìm thấy
//   --largest  chỉ giữ chủ thể có diện tích lớn nhất (thường là người ở tiền cảnh)
//   --index N  chỉ giữ chủ thể thứ N (xem số bằng --list)
//   --list     in danh sách chủ thể (chỉ số, diện tích %, khung) rồi thoát
//   --pad P    chừa lề trong suốt P × cạnh dài quanh vùng cắt (mặc định 0,03) để viền sticker không bị xén
// Kết quả: PNG nền trong suốt, đã cắt sát vùng chủ thể (+ lề). Viền sticker trắng do component Cutout vẽ lúc render.
// Không tìm thấy chủ thể: thoát mã 2, in "NO_SUBJECT".
import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
guard args.count >= 3 else { print("dùng: swift cutout_vision.swift <in> <out.png> [--all|--largest|--index N] [--list] [--pad 0.03]"); exit(1) }
let inURL = URL(fileURLWithPath: args[1]), outURL = URL(fileURLWithPath: args[2])
func opt(_ k: String) -> String? { if let i = args.firstIndex(of: k), i + 1 < args.count { return args[i + 1] }; return nil }
let pad = Double(opt("--pad") ?? "0.03") ?? 0.03

guard let src = CIImage(contentsOf: inURL, options: [.applyOrientationProperty: true]) else { print("không đọc được ảnh"); exit(1) }
let ctx = CIContext()
guard let cg = ctx.createCGImage(src, from: src.extent) else { print("không tạo được CGImage"); exit(1) }

let req = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cg, options: [:])
do { try handler.perform([req]) } catch { print("Vision lỗi: \(error)"); exit(1) }
guard let obs = req.results?.first, !obs.allInstances.isEmpty else { print("NO_SUBJECT"); exit(2) }

// diện tích từng chủ thể (đếm điểm ảnh của mặt nạ instance)
func area(_ inst: Int) -> (Double, CGRect) {
  guard let pb = try? obs.generateScaledMaskForImage(forInstances: IndexSet(integer: inst), from: handler) else { return (0, .zero) }
  CVPixelBufferLockBaseAddress(pb, .readOnly); defer { CVPixelBufferUnlockBaseAddress(pb, .readOnly) }
  let w = CVPixelBufferGetWidth(pb), h = CVPixelBufferGetHeight(pb), row = CVPixelBufferGetBytesPerRow(pb)
  let base = CVPixelBufferGetBaseAddress(pb)!.assumingMemoryBound(to: Float32.self)
  var n = 0, minX = w, minY = h, maxX = 0, maxY = 0
  for y in stride(from: 0, to: h, by: 2) { for x in stride(from: 0, to: w, by: 2) {
    if base[y * row / 4 + x] > 0.5 { n += 1; minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y) } } }
  return (Double(n * 4) / Double(w * h) * 100, CGRect(x: minX, y: minY, width: max(0, maxX - minX), height: max(0, maxY - minY)))
}
let insts = Array(obs.allInstances)
if args.contains("--list") {
  for i in insts { let (a, r) = area(i); print(String(format: "%d\t%.1f%%\t%@", i, a, NSStringFromRect(r))) }
  exit(0)
}
var keep = obs.allInstances
if args.contains("--largest") { keep = IndexSet(integer: insts.max(by: { area($0).0 < area($1).0 })!) }
if let s = opt("--index"), let n = Int(s) { keep = IndexSet(integer: n) }

guard let masked = try? obs.generateMaskedImage(ofInstances: keep, from: handler, croppedToInstancesExtent: true) else { print("không tạo được ảnh cắt"); exit(1) }
var out = CIImage(cvPixelBuffer: masked)
let e = out.extent, p = max(e.width, e.height) * pad
out = out.transformed(by: CGAffineTransform(translationX: p, y: p))
let canvas = CGRect(x: 0, y: 0, width: e.width + 2 * p, height: e.height + 2 * p)
let clear = CIImage(color: .clear).cropped(to: canvas)
out = out.composited(over: clear)
guard let cs = CGColorSpace(name: CGColorSpace.sRGB) else { exit(1) }
do { try ctx.writePNGRepresentation(of: out, to: outURL, format: .RGBA8, colorSpace: cs) } catch { print("ghi PNG lỗi: \(error)"); exit(1) }
print(String(format: "OK %@  %d chủ thể giữ / %d tìm thấy  %.0fx%.0f", outURL.lastPathComponent, keep.count, insts.count, canvas.width, canvas.height))
