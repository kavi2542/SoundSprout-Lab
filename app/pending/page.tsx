import Link from "next/link"

export default function PendingPage() {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center">
          <div style={{ fontSize: 64 }}>⏳</div>
          <h1>กำลังรอการอนุมัติ</h1>
          <p>
            บัญชีของคุณถูกส่งไปยังผู้ดูแลระบบแล้ว
            กรุณารอการอนุมัติ แล้วลองเข้าสู่ระบบใหม่
          </p>
          <Link href="/login">กลับไปหน้าเข้าสู่ระบบ</Link>
        </div>
      </div>
    </div>
  )
}