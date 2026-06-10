"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

export default function NewResearchPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user as any
  const [form, setForm] = useState({
    plantType: "",
    morseCode: "",
    growthRate: 50,
    notes: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const val = e.target.type === "range" ? Number(e.target.value) : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    const res = await fetch("/api/research", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) { setError(data.error); return }
    router.push("/research")
  }

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="navbar-brand">🌱 SoundSprout Lab</div>
          <div className="navbar-nav">
            <Link href="/dashboard" className="nav-link">หน้าหลัก</Link>
            <Link href="/research" className="nav-link active">งานวิจัย</Link>
            <Link href="/community" className="nav-link">ชุมชน</Link>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="text-sm text-muted">{user?.name}</span>
          <button className="btn btn-outline btn-sm" onClick={() => signOut({ callbackUrl: "/" })}>
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <div className="container page" style={{ maxWidth: 600 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24 }}>
          📝 บันทึกผลการทดลองใหม่
        </h1>

        {error && <div className="alert-error">{error}</div>}

        <div className="card">
          {/* Step indicator */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {["ชนิดพืช", "รหัสเสียง", "ผลเติบโต"].map((s, i) => (
              <div key={s} style={{ flex: 1, padding: "6px 12px", borderRadius: 8, background: "var(--green-50)", color: "var(--green-700)", fontSize: 13, textAlign: "center", fontWeight: 500 }}>
                {i + 1}. {s}
              </div>
            ))}
          </div>

          <form onSubmit={submit}>
            <div className="form-group">
              <label>① ชนิดพืช *</label>
              <input
                name="plantType"
                value={form.plantType}
                onChange={handle}
                required
                placeholder="เช่น ข้าวหอมมะลิ, ข้าวโพด"
              />
            </div>

            <div className="form-group">
              <label>② รหัสเสียง (Morse Code) *</label>
              <input
                name="morseCode"
                value={form.morseCode}
                onChange={handle}
                required
                placeholder="เช่น . - . - . ."
                style={{ fontFamily: "monospace" }}
              />
              <p className="text-sm text-muted" style={{ marginTop: 6 }}>
                ใช้ . (จุด) และ - (ขีด) คั่นด้วยเว้นวรรค
              </p>
            </div>

            <div className="form-group">
              <label>
                ③ ผลการเติบโต:{" "}
                <strong style={{ color: "var(--green-700)" }}>{form.growthRate}%</strong>
              </label>
              <input
                type="range"
                name="growthRate"
                min={0}
                max={100}
                value={form.growthRate}
                onChange={handle}
                style={{ width: "100%", marginTop: 8 }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}>
                <span>0%</span><span>50%</span><span>100%</span>
              </div>
            </div>

            <div className="form-group">
              <label>หมายเหตุ</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handle}
                rows={3}
                placeholder="รายละเอียดเพิ่มเติม..."
                style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--gray-200)", borderRadius: 8, fontSize: 14, fontFamily: "inherit", resize: "vertical" }}
              />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => router.back()}
                style={{ width: "auto" }}
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ flex: 1 }}
              >
                {loading ? "กำลังบันทึก..." : "บันทึกผล"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}