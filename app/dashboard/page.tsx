"use client"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"

export default function DashboardPage() {
  const { data: session } = useSession()
  const user = session?.user as any

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="navbar-brand">🌱 SoundSprout Lab</div>
          <div className="navbar-nav">
            <Link href="/dashboard" className="nav-link active">หน้าหลัก</Link>
            <Link href="/research" className="nav-link">งานวิจัย</Link>
            <Link href="/community" className="nav-link">ชุมชน</Link>
            <Link href="/documents" className="nav-link">เอกสารงานวิจัย</Link>
            {user?.role === "ADMIN" && (
              <Link href="/admin" className="nav-link">จัดการระบบ</Link>
            )}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="text-sm text-muted">{user?.name}</span>
          {user?.role === "ADMIN" && (
            <span className="badge badge-admin">Admin</span>
          )}
          <button
            className="btn btn-outline btn-sm"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            ออกจากระบบ
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="container page">
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
          สวัสดี, {user?.name} 👋
        </h1>
        <p className="text-muted text-sm mb-24">ยินดีต้อนรับสู่ SoundSprout Lab</p>

      {/* เมนูหลัก */}
<div className="grid-2" style={{ gap: 16 }}>
  <Link href="/research" style={{ textDecoration: "none" }}>
    <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid var(--green-500)" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>ค้นหางานวิจัย</h2>
      <p className="text-sm text-muted">ค้นหาด้วยชนิดพืชหรือรหัสเสียง Morse Code</p>
    </div>
  </Link>

  <Link href="/research/new" style={{ textDecoration: "none" }}>
    <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid var(--green-500)" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>📝</div>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>บันทึกผลใหม่</h2>
      <p className="text-sm text-muted">เพิ่มข้อมูลงานวิจัยของคุณ</p>
    </div>
  </Link>

  <Link href="/community" style={{ textDecoration: "none" }}>
    <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid var(--green-500)" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>💬</div>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>ชุมชนแลกเปลี่ยน</h2>
      <p className="text-sm text-muted">ตั้งกระทู้ แสดงความคิดเห็น</p>
    </div>
  </Link>

  {/* ใหม่: เอกสารงานวิจัย */}
  <Link href="/documents" style={{ textDecoration: "none" }}>
    <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid #f59e0b" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>📄</div>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>เอกสารงานวิจัย</h2>
      <p className="text-sm text-muted">จัดการไฟล์ PDF และรายงานงานวิจัย</p>
    </div>
  </Link>

  {/* ใหม่: โปรไฟล์ */}
  <Link href="/profile" style={{ textDecoration: "none" }}>
    <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid #3b82f6" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>👤</div>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>โปรไฟล์</h2>
      <p className="text-sm text-muted">ดูและแก้ไขข้อมูลส่วนตัว</p>
    </div>
  </Link>

  {user?.role === "ADMIN" && (
    <Link href="/admin" style={{ textDecoration: "none" }}>
      <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid #8b5cf6" }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>🛡</div>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>จัดการผู้ใช้</h2>
        <p className="text-sm text-muted">อนุมัติ/ปฏิเสธสมาชิกใหม่</p>
      </div>
    </Link>
  )}
</div>
      </div>
    </div>
  )
}