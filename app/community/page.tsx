"use client";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: { name: string };
};

type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  authorId: string;
  author: { name: string };
  comments: Comment[];

  likes: {
    userId: string;
  }[];
};

export default function CommunityPage() {
  const { data: session } = useSession();
  const user = session?.user as any;
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const [comment, setComment] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);
  const [editPost, setEditPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const res = await fetch("/api/community");
    if (res.ok) setPosts(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const submitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/community", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    });
    setNewPost({ title: "", content: "" });
    setShowForm(false);
    load();
  };

  const updatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPost) return;
    await fetch(`/api/community/${editPost.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editPost.title,
        content: editPost.content,
      }),
    });
    setEditPost(null);
    load();
  };

  const deletePost = async (postId: string) => {
    if (!confirm("ลบกระทู้นี้?")) return;
    await fetch(`/api/community/${postId}`, { method: "DELETE" });
    load();
  };

  const submitComment = async (postId: string) => {
    if (!comment[postId]?.trim()) return;
    await fetch("/api/community/comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, content: comment[postId] }),
    });
    setComment({ ...comment, [postId]: "" });
    load();
  };
  const toggleLike = async (postId: string) => {
    await fetch("/api/community/like", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postId }),
    });

    load();
  };

  return (
    <div>
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="navbar-brand">🌱 SoundSprout Lab</div>
          <div className="navbar-nav">
            <Link href="/dashboard" className="nav-link">
              หน้าหลัก
            </Link>
            <Link href="/research" className="nav-link">
              งานวิจัย
            </Link>
            <Link href="/community" className="nav-link active">
              ชุมชน
            </Link>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="text-sm text-muted">{user?.name}</span>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => signOut({ callbackUrl: "/" })}
            style={{ width: "auto" }}
          >
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <div className="container page" style={{ maxWidth: 720 }}>
        <div className="flex-between mb-24">
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>💬 Community</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
            style={{ width: "auto" }}
          >
            + ตั้งกระทู้
          </button>
        </div>

        {/* ฟอร์มตั้งกระทู้ใหม่ */}
        {showForm && (
          <div className="card mb-24">
            <form onSubmit={submitPost}>
              <div style={{ marginBottom: 16 }}>
                <label>หัวข้อกระทู้ *</label>
                <input
                  value={newPost.title}
                  onChange={(e) =>
                    setNewPost({ ...newPost, title: e.target.value })
                  }
                  required
                  placeholder="หัวข้อที่น่าสนใจ..."
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label>เนื้อหา *</label>
                <textarea
                  rows={4}
                  value={newPost.content}
                  onChange={(e) =>
                    setNewPost({ ...newPost, content: e.target.value })
                  }
                  required
                  placeholder="แชร์ประสบการณ์หรือถามคำถาม..."
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid var(--gray-200)",
                    borderRadius: 8,
                    fontSize: 14,
                    fontFamily: "inherit",
                    resize: "vertical",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowForm(false)}
                  style={{ width: "auto" }}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "auto" }}
                >
                  โพสต์
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ฟอร์มแก้ไขกระทู้ */}
        {editPost && (
          <div
            className="card mb-24"
            style={{ borderLeft: "4px solid var(--green-500)" }}
          >
            <h3 style={{ marginBottom: 16, fontWeight: 600 }}>
              ✏️ แก้ไขกระทู้
            </h3>
            <form onSubmit={updatePost}>
              <div style={{ marginBottom: 16 }}>
                <label>หัวข้อกระทู้ *</label>
                <input
                  value={editPost.title}
                  onChange={(e) =>
                    setEditPost({ ...editPost, title: e.target.value })
                  }
                  required
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label>เนื้อหา *</label>
                <textarea
                  rows={4}
                  value={editPost.content}
                  onChange={(e) =>
                    setEditPost({ ...editPost, content: e.target.value })
                  }
                  required
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid var(--gray-200)",
                    borderRadius: 8,
                    fontSize: 14,
                    fontFamily: "inherit",
                    resize: "vertical",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setEditPost(null)}
                  style={{ width: "auto" }}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "auto" }}
                >
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        )}

        {/* รายการโพสต์ */}
        {loading ? (
          <p className="text-muted text-center">กำลังโหลด...</p>
        ) : posts.length === 0 ? (
          <p className="text-muted text-center">
            ยังไม่มีกระทู้ เริ่มตั้งกระทู้แรกได้เลย!
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {posts.map((post) => (
              <div
              key={post.id}
              className="card"
              style={{
                borderRadius: 18,
                border: "1px solid #e5e7eb",
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                padding: 20,
                background: "#fff",
              }}
            >
                <div className="flex-between" style={{ marginBottom: 12 }}>
                <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: 12,
  }}
>
  <div
    style={{
      width: 42,
      height: 42,
      borderRadius: "50%",
      background: "#16a34a",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: 18,
    }}
  >
    {post.author.name.charAt(0).toUpperCase()}
  </div>

  <div>
    <h2
      style={{
        fontSize: 17,
        fontWeight: 600,
        marginBottom: 2,
      }}
    >
      {post.title}
    </h2>

    <p
      style={{
        fontSize: 13,
        color: "#6b7280",
      }}
    >
      {post.author.name} ·{" "}
      {new Date(post.createdAt).toLocaleDateString("th-TH")}
    </p>
  </div>
</div>
                  {(user?.id === post.authorId || user?.role === "ADMIN") && (
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => setEditPost(post)}
                        style={{ width: "auto" }}
                      >
                        ✏️ แก้ไข
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deletePost(post.id)}
                        style={{ width: "auto" }}
                      >
                        🗑 ลบ
                      </button>
                    </div>
                  )}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                  {post.content}
                </p>
                <div style={{ marginBottom: 16 }}>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ width: "auto",backgroundColor:"var(--green-100)" }}
                    onClick={() => toggleLike(post.id)}
                  >
                    👍 ({post.likes?.length || 0})
                  </button>
                </div>

                {/* ความคิดเห็น */}
                {post.comments.length > 0 && (
                  <div
                    style={{
                      borderLeft: "3px solid var(--green-100)",
                      paddingLeft: 14,
                      marginBottom: 14,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {post.comments.map((c) => (
                     <div
                     key={c.id}
                     style={{
                       background: "#f8fafc",
                       padding: 12,
                       borderRadius: 12,
                     }}
                   >
                     <p
                       style={{
                         fontSize: 13,
                         fontWeight: 600,
                         color: "#166534",
                         marginBottom: 6,
                       }}
                     >
                       {c.author.name}
                     </p>
                   
                     <p
                       style={{
                         fontSize: 14,
                         margin: 0,
                       }}
                     >
                       {c.content}
                     </p>
                   </div>
                    ))}
                  </div>
                )}

                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    placeholder="แสดงความคิดเห็น..."
                    value={comment[post.id] ?? ""}
                    onChange={(e) =>
                      setComment({ ...comment, [post.id]: e.target.value })
                    }
                    onKeyDown={(e) =>
                      e.key === "Enter" && submitComment(post.id)
                    }
                    style={{ flex: 1, fontSize: 13 }}
                  />
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => submitComment(post.id)}
                    style={{ width: "auto" }}
                  >
                    ส่ง
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
