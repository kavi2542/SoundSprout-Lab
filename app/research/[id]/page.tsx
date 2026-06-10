"use client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { supabase } from "@/lib/supabase"

type Log = {
  id: string
  growthRate: number
  notes?: string
  imageUrl?: string
  createdAt: string
}

type Research = {
  id: string
  plantType: string
  morseCode: string
  growthRate: number
  notes?: string
  createdAt: string
  authorId: string
  author: { name: string }
}

export default function ResearchDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { data: session } = useSession()
  const user = session?.user as any
  const [data, setData] = useState<Research | null>(null)
  const [logs, setLogs] = useState<Log[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [addingLog, setAddingLog] = useState(false)
  const [form, setForm] = useState({ plantType: "", morseCode: "", growthRate: 50, notes: "" })
  const [logForm, setLogForm] = useState({ growthRate: 50, notes: "" })
  const [saving, setSaving] = useState(false)
  const [editingLogId, setEditingLogId] = useState<string | null>(null)
  const [editLogForm, setEditLogForm] = useState({ growthRate: 50, notes: "" })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")

  const load = async () => {
    const res = await fetch(`/api/research/${params.id}`)
    if (res.ok) {
      const d = await res.json()
      setData(d)
      setForm({ plantType: d.plantType, morseCode: d.morseCode, growthRate: d.growthRate, notes: d.notes ?? "" })
    }
    const logRes = await fetch(`/api/research/${params.id}/logs`)
    if (logRes.ok) setLogs(await logRes.json())
    setLoading(false)
  }

  useEffect(() => { load() }, [params.id])

  const uploadImage = async (file: File) => {
    const ext = file.name.split(".").pop()
    const fileName = `${Date.now()}.${ext}`
    const { error } = await supabase.storage.from("research-images").upload(fileName, file)
    if (error) return null
    const { data: urlData } = supabase.storage.from("research-images").getPublicUrl(fileName)
    return urlData.publicUrl
  }

  const save = async () => {
    setSaving(true)
    const res = await fetch(`/api/research/${params.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      const d = await res.json()
      setData(d)
      setEditing(false)
    }
    setSaving(false)
  }

  const saveLog = async () => {
    setSaving(true)
    let imageUrl = ""
    if (imageFile) {
      const url = await uploadImage(imageFile)
      if (url) imageUrl = url
    }
    await fetch(`/api/research/${params.id}/logs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...logForm, imageUrl }),
    })
    setLogForm({ growthRate: 50, notes: "" })
    setImageFile(null)
    setImagePreview("")
    setAddingLog(false)
    load()
    setSaving(false)
  }

  const saveEditLog = async (logId: string) => {
    setSaving(true)
    await fetch(`/api/research/${params.id}/logs`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ logId, ...editLogForm }),
    })
    setEditingLogId(null)
    load()
    setSaving(false)
  }

  const deleteLog = async (logId: string) => {
    if (!confirm("ลบบันทึกนี้?")) return
    await fetch(`/api/research/${params.id}/logs`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ logId }),
    })
    load()
  }

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const val = e.target.type === "range" ? Number(e.target.value) : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  const handleLog = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const val = e.target.type === "range" ? Number(e.target.value) : e.target.value
    setLogForm({ ...logForm, [e.target.name]: val })
  }

  if (loading) return <p style={{ padding: 32 }}>กำลังโหลด...</p>
  if (!data) return <p style={{ padding: 32 }}>ไม่พบข้อมูล</p>

  const isOwner = user?.id === data.authorId || user?.role === "ADMIN"

  return (
    <div>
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
          <button className="btn btn-outline btn-sm" onClick={() => signOut({ callbackUrl: "/" })} style={{ width: "auto" }}>
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <div className="container page" style={{ maxWidth: 700 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <button className="btn btn-outline btn-sm" onClick={() => router.back()} style={{ width: "auto" }}>← กลับ</button>
          {isOwner && !editing && (
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-outline btn-sm" onClick={() => setAddingLog(true)} style={{ width: "auto" }}>+ บันทึกความคืบหน้า</button>
              <button className="btn btn-primary btn-sm" onClick={() => setEditing(true)} style={{ width: "auto" }}>✏️ แก้ไข</button>
            </div>
          )}
        </div>

        {/* ข้อมูลหลัก */}
        <div className="card" style={{ marginBottom: 16 }}>
          {!editing ? (
            <>
              <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>🌿 {data.plantType}</h1>
              <p className="text-sm text-muted" style={{ marginBottom: 24 }}>
                บันทึกโดย {data.author.name} · {new Date(data.createdAt).toLocaleDateString("th-TH")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                <div style={{ background: "var(--gray-50)", borderRadius: 8, padding: 16 }}>
                  <p className="text-sm text-muted" style={{ marginBottom: 4 }}>รหัสเสียง (Morse Code)</p>
                  <p style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 600 }}>{data.morseCode}</p>
                </div>
                <div style={{ background: "var(--gray-50)", borderRadius: 8, padding: 16 }}>
                  <p className="text-sm text-muted" style={{ marginBottom: 4 }}>ผลการเติบโตล่าสุด</p>
                  <p style={{ fontSize: 32, fontWeight: 700, color: "var(--green-700)" }}>{data.growthRate}%</p>
                </div>
              </div>
              <div style={{ height: 12, background: "var(--gray-100)", borderRadius: 99, marginBottom: 8 }}>
                <div style={{ width: `${data.growthRate}%`, height: "100%", background: "var(--green-500)", borderRadius: 99 }} />
              </div>
              {data.notes && (
                <p style={{ lineHeight: 1.7, background: "var(--gray-50)", borderRadius: 8, padding: 16, marginTop: 16 }}>{data.notes}</p>
              )}
            </>
          ) : (
            <>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>✏️ แก้ไขงานวิจัย</h2>
              <div style={{ marginBottom: 16 }}>
                <label>ชนิดพืช *</label>
                <input name="plantType" value={form.plantType} onChange={handle} required />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label>รหัสเสียง *</label>
                <input name="morseCode" value={form.morseCode} onChange={handle} required style={{ fontFamily: "monospace" }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label>ผลการเติบโต: <strong style={{ color: "var(--green-700)" }}>{form.growthRate}%</strong></label>
                <input type="range" name="growthRate" min={0} max={100} value={form.growthRate} onChange={handle} style={{ width: "100%", marginTop: 8 }} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label>หมายเหตุ</label>
                <textarea name="notes" value={form.notes} onChange={handle} rows={3} style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--gray-200)", borderRadius: 8, fontSize: 14, fontFamily: "inherit", resize: "vertical" }} />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-outline" onClick={() => setEditing(false)} style={{ width: "auto" }}>ยกเลิก</button>
                <button className="btn btn-primary" onClick={save} disabled={saving} style={{ flex: 1 }}>
                  {saving ? "กำลังบันทึก..." : "บันทึกการแก้ไข"}
                </button>
              </div>
            </>
          )}
        </div>

        {/* ฟอร์มบันทึก log ใหม่ */}
        {addingLog && (
          <div className="card" style={{ marginBottom: 16, borderLeft: "4px solid var(--green-500)" }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>📊 บันทึกความคืบหน้าใหม่</h3>
            <div style={{ marginBottom: 16 }}>
              <label>ผลการเติบโต: <strong style={{ color: "var(--green-700)" }}>{logForm.growthRate}%</strong></label>
              <input type="range" name="growthRate" min={0} max={100} value={logForm.growthRate} onChange={handleLog} style={{ width: "100%", marginTop: 8 }} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label>หมายเหตุ</label>
              <textarea name="notes" value={logForm.notes} onChange={handleLog} rows={2} placeholder="บันทึกสิ่งที่สังเกตได้..." style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--gray-200)", borderRadius: 8, fontSize: 14, fontFamily: "inherit", resize: "vertical" }} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label>📷 แนบรูปภาพ</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)) }
                }}
                style={{ width: "100%", padding: "8px 0", fontSize: 14 }}
              />
              {imagePreview && (
                <img src={imagePreview} alt="preview" style={{ marginTop: 8, width: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 8 }} />
              )}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-outline" onClick={() => { setAddingLog(false); setImageFile(null); setImagePreview("") }} style={{ width: "auto" }}>ยกเลิก</button>
              <button className="btn btn-primary" onClick={saveLog} disabled={saving} style={{ width: "auto" }}>
                {saving ? "กำลังบันทึก..." : "บันทึก"}
              </button>
            </div>
          </div>
        )}

        {/* ประวัติ log */}
        {logs.length > 0 && (
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>📈 ประวัติความคืบหน้า ({logs.length} ครั้ง)</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {logs.map((log, i) => (
                <div key={log.id} style={{ background: "var(--gray-50)", borderRadius: 8, padding: "12px 16px" }}>
                  {editingLogId === log.id ? (
                    <div>
                      <div style={{ marginBottom: 12 }}>
                        <label style={{ fontSize: 13, color: "var(--gray-500)" }}>
                          ผลการเติบโต: <strong style={{ color: "var(--green-700)" }}>{editLogForm.growthRate}%</strong>
                        </label>
                        <input type="range" min={0} max={100} value={editLogForm.growthRate}
                          onChange={(e) => setEditLogForm({ ...editLogForm, growthRate: Number(e.target.value) })}
                          style={{ width: "100%", marginTop: 4 }} />
                      </div>
                      <div style={{ marginBottom: 12 }}>
                        <textarea value={editLogForm.notes}
                          onChange={(e) => setEditLogForm({ ...editLogForm, notes: e.target.value })}
                          rows={2} placeholder="หมายเหตุ..."
                          style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--gray-200)", borderRadius: 8, fontSize: 13, fontFamily: "inherit", resize: "vertical" }} />
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => setEditingLogId(null)} style={{ width: "auto" }}>ยกเลิก</button>
                        <button className="btn btn-primary btn-sm" onClick={() => saveEditLog(log.id)} disabled={saving} style={{ width: "auto" }}>บันทึก</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                        <div style={{ minWidth: 32, height: 32, borderRadius: "50%", background: "var(--green-600)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>
                          {i + 1}
                        </div>
                        <div
                          style={{ flex: 1, cursor: "pointer" }}
                          onClick={() => router.push(`/research/${params.id}/logs/${log.id}`)}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                            <div style={{ flex: 1, height: 6, background: "var(--gray-200)", borderRadius: 99 }}>
                              <div style={{ width: `${log.growthRate}%`, height: "100%", background: "var(--green-500)", borderRadius: 99 }} />
                            </div>
                            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--green-700)", minWidth: 40 }}>{log.growthRate}%</span>
                          </div>
                          {log.notes && <p className="text-sm text-muted">{log.notes}</p>}
                          {log.imageUrl && (
                            <img src={log.imageUrl} alt="log" style={{ marginTop: 8, width: "100%", maxHeight: 150, objectFit: "cover", borderRadius: 8 }} />
                          )}
                          <p className="text-sm text-muted" style={{ marginTop: 4 }}>
                            {new Date(log.createdAt).toLocaleDateString("th-TH")} · กดเพื่อดูรายละเอียด →
                          </p>
                        </div>
                        {isOwner && (
                          <div style={{ display: "flex", gap: 4 }}>
                            <button className="btn btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); setEditingLogId(log.id); setEditLogForm({ growthRate: log.growthRate, notes: log.notes ?? "" }) }} style={{ width: "auto", fontSize: 12 }}>✏️</button>
                            <button className="btn btn-danger btn-sm" onClick={(e) => { e.stopPropagation(); deleteLog(log.id) }} style={{ width: "auto", fontSize: 12 }}>🗑</button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}