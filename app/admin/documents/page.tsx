"use client"

import { useEffect, useState } from "react"

export default function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<any[]>([])

  useEffect(() => {
    loadDocuments()
  }, [])

  const loadDocuments = async () => {
    const res = await fetch("/api/admin/documents")
    const data = await res.json()
    setDocuments(data)
  }

  const updateStatus = async (
    id: string,
    status: "APPROVED" | "REJECTED"
  ) => {
    await fetch("/api/admin/documents", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        documentId: id,
        status,
      }),
    })

    loadDocuments()
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>📄 เอกสารรออนุมัติ</h1>

      {documents.length === 0 ? (
        <p>ไม่มีเอกสารรออนุมัติ</p>
      ) : (
        documents.map((doc) => (
          <div
            key={doc.id}
            style={{
              border: "1px solid #ddd",
              padding: 16,
              marginBottom: 12,
              borderRadius: 8,
            }}
          >
            <h3>{doc.title}</h3>

            <p>{doc.description}</p>

            <p>สถานะ: {doc.status}</p>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() =>
                  updateStatus(doc.id, "APPROVED")
                }
              >
                ✓ อนุมัติ
              </button>

              <button
                onClick={() =>
                  updateStatus(doc.id, "REJECTED")
                }
              >
                ✕ ปฏิเสธ
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}