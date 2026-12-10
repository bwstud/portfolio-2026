// Render pages of a PDF to PNG for a visual check (sips only renders page 1).
// Usage: swift pages.swift <file.pdf> <out-prefix> [page numbers, 1-based; default 1 2]
import PDFKit; import AppKit
let a = CommandLine.arguments; let doc = PDFDocument(url: URL(fileURLWithPath: a[1]))!
let pages = a.count > 3 ? a[3...].compactMap { Int($0) } : [1, 2]
for n in pages where n <= doc.pageCount {
  let img = doc.page(at: n - 1)!.thumbnail(of: NSSize(width: 900, height: 1165), for: .mediaBox)
  let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2] + "-\(n).png"))
}
print(doc.pageCount, "pages")
