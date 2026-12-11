import AppKit
// 用法: swift icon.swift 输出.png 尺寸 圆角比例(0=满幅) 内边距比例
let a = CommandLine.arguments, n = Int(a[2])!, r = Double(a[3])!, pad = Double(a[4])!
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: n, pixelsHigh: n, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let s = Double(n), b = NSRect(x: s*pad, y: s*pad, width: s*(1-2*pad), height: s*(1-2*pad)), w = b.width
let bg = NSBezierPath(roundedRect: b, xRadius: w*r, yRadius: w*r)
NSGradient(starting: NSColor(red: 0.17, green: 0.70, blue: 0.43, alpha: 1), ending: NSColor(red: 0.07, green: 0.45, blue: 0.26, alpha: 1))!.draw(in: bg, angle: -70)
func P(_ x: Double, _ y: Double) -> NSPoint { NSPoint(x: b.minX + w*x, y: b.minY + w*y) }
let bolt = NSBezierPath(); bolt.move(to: P(0.575, 0.83))
for p in [P(0.25, 0.44), P(0.47, 0.44), P(0.425, 0.17), P(0.75, 0.56), P(0.53, 0.56)] { bolt.line(to: p) }
bolt.close(); bolt.lineJoinStyle = .round; bolt.lineWidth = w*0.045; NSColor.white.set(); bolt.fill(); bolt.stroke()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[1]))
