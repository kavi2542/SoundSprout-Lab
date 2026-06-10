import { writeFile, readdir, mkdir, unlink } from "fs/promises"
import path from "path"
import { Buffer } from "buffer"

const uploadDir = path.join(process.cwd(), "public/uploads")

// 🔥 สร้างโฟลเดอร์ถ้ายังไม่มี
async function ensureDir() {
  await mkdir(uploadDir, { recursive: true })
}

/* =========================
   📤 UPLOAD FILE (POST)
========================= */
export async function POST(req) {
  try {
    await ensureDir()

    const formData = await req.formData()
    const file = formData.get("file")
    const title = formData.get("title")

    if (!file) {
      return Response.json({ error: "No file" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const fileName = `${Date.now()}-${file.name}`
    const filePath = path.join(uploadDir, fileName)

    await writeFile(filePath, buffer)

    return Response.json({
      name: fileName,
      title: title || "ไม่มีชื่อเอกสาร",
      url: `/uploads/${fileName}`
    })
  } catch (err) {
    console.error("UPLOAD ERROR:", err)
    return Response.json({ error: "Upload failed" }, { status: 500 })
  }
}

/* =========================
   📄 GET FILE LIST
========================= */
export async function GET() {
  try {
    await ensureDir()

    const files = await readdir(uploadDir)

    return Response.json(
      files.map((f) => ({
        name: f,
        title: f,
        url: `/uploads/${f}`
      }))
    )
  } catch (err) {
    console.error("GET ERROR:", err)
    return Response.json([])
  }
}

/* =========================
   🗑 DELETE FILE
========================= */
export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url)
    const name = searchParams.get("name")

    if (!name) {
      return Response.json({ error: "No file name" }, { status: 400 })
    }

    const filePath = path.join(uploadDir, name)

    await unlink(filePath)

    return Response.json({
      message: "Deleted successfully"
    })
  } catch (err) {
    console.error("DELETE ERROR:", err)
    return Response.json({ error: "Delete failed" }, { status: 500 })
  }
}