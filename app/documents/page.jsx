"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"

export default function DocumentsPage() {
  const { data: session } = useSession()
  const user = session?.user

  const [file, setFile] = useState(null)
  const [title, setTitle] = useState("")
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(false)

  // 📄 โหลดไฟล์
  const fetchDocs = async () => {
    try {
      const res = await fetch("/api/documents")
      const data = await res.json()
      setDocs(data)
    } catch (err) {
      console.log(err)
      setDocs([])
    }
  }

  useEffect(() => {
    fetchDocs()
  }, [])

  // 📤 upload
  const uploadFile = async () => {
    if (!file || !title) {
      alert("กรอกชื่อเอกสาร + เลือกไฟล์ก่อน")
      return
    }

    setLoading(true)

    const formData = new FormData()
    formData.append("file", file)
    formData.append("title", title)

    const res = await fetch("/api/documents", {
      method: "POST",
      body: formData
    })

    if (!res.ok) {
      alert("อัปโหลดไม่สำเร็จ")
      setLoading(false)
      return
    }

    setFile(null)
    setTitle("")
    setLoading(false)
    fetchDocs()
  }

  // 🗑 delete
  const deleteFile = async (name) => {
    if (!confirm("ต้องการลบไฟล์นี้ใช่ไหม?")) return

    const res = await fetch(`/api/documents?name=${name}`, {
      method: "DELETE"
    })

    if (res.ok) {
      fetchDocs()
    } else {
      alert("ลบไม่สำเร็จ")
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      
      {/* HEADER */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>
          📚 เอกสารงานวิจัย (PDF Library)
        </h1>
        <p style={{ color: "#666", marginTop: 6 }}>
          จัดเก็บไฟล์ PDF พร้อมชื่อเอกสาร
        </p>
      </div>

      {/* UPLOAD CARD */}
      <div
        style={{
          padding: 20,
          border: "1px solid #e5e5e5",
          borderRadius: 14,
          marginBottom: 30,
          background: "#fafafa",
          boxShadow: "0 6px 18px rgba(0,0,0,0.05)"
        }}
      >
        <h3 style={{ marginBottom: 10 }}>📤 อัปโหลดเอกสาร</h3>

        {/* TITLE */}
        <input
          type="text"
          placeholder="ชื่อเอกสาร เช่น งานวิจัยเรื่องพืช"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 10,
            border: "1px solid #ddd",
            borderRadius: 10,
            outline: "none"
          }}
        />

        {/* FILE */}
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ marginTop: 10 }}
        />

        {/* BUTTON UPLOAD */}
        <button
          onClick={uploadFile}
          disabled={loading}
          style={{
            marginTop: 14,
            padding: "12px 16px",
            borderRadius: 10,
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            background: loading ? "#9ca3af" : "#2563eb",
            color: "white",
            fontWeight: 700,
            transition: "all 0.2s ease",
            boxShadow: "0 4px 14px rgba(37, 99, 235, 0.35)"
          }}
          onMouseOver={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = "translateY(-2px)"
              e.currentTarget.style.boxShadow = "0 8px 22px rgba(37, 99, 235, 0.45)"
            }
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)"
            e.currentTarget.style.boxShadow = "0 4px 14px rgba(37, 99, 235, 0.35)"
          }}
        >
          {loading ? "กำลังอัปโหลด..." : "📤 อัปโหลด PDF"}
        </button>
      </div>

      {/* LIST */}
      <h3 style={{ marginBottom: 12 }}>📄 รายการเอกสาร</h3>

      {docs.length === 0 && (
        <div style={{ color: "#888" }}>ยังไม่มีเอกสาร</div>
      )}

      <div style={{ display: "grid", gap: 12 }}>
        {docs.map((doc, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 16,
              border: "1px solid #eee",
              borderRadius: 14,
              background: "white",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)"
            }}
          >
            {/* LEFT */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 28 }}>📄</div>

              <div>
                <div style={{ fontWeight: 700 }}>
                  {doc.title}
                </div>
                <div style={{ fontSize: 12, color: "#888" }}>
                  {doc.name}
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div style={{ display: "flex", gap: 10 }}>
              
              {/* OPEN */}
              <a
                href={doc.url}
                target="_blank"
                style={{
                  padding: "7px 12px",
                  borderRadius: 8,
                  background: "#e0f2fe",
                  color: "#0369a1",
                  textDecoration: "none",
                  fontSize: 12,
                  fontWeight: 700,
                  transition: "all 0.2s ease",
                  boxShadow: "0 2px 6px rgba(3, 105, 161, 0.15)"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)"
                  e.currentTarget.style.background = "#bae6fd"
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "scale(1)"
                  e.currentTarget.style.background = "#e0f2fe"
                }}
              >
                เปิดไฟล์
              </a>

              {/* DELETE */}
              {user?.role === "ADMIN" && (
                <button
                  onClick={() => deleteFile(doc.name)}
                  style={{
                    padding: "7px 12px",
                    borderRadius: 8,
                    background: "#fee2e2",
                    color: "#b91c1c",
                    border: "none",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: "0 2px 6px rgba(185, 28, 28, 0.15)"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)"
                    e.currentTarget.style.background = "#fecaca"
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "scale(1)"
                    e.currentTarget.style.background = "#fee2e2"
                  }}
                >
                  ลบ
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}