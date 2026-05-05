import { useState, useEffect } from "react";

// ─── MASHQ 1: Sahifa sarlavhasi o'zgaruvchisi ───────────────────────────────
function Mashq1() {
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = name ? name : "Portfolio";
  }, [name]);

  return (
    <div className="mashq-card">
      <div className="mashq-header">
        <span className="mashq-num">01</span>
        <div>
          <h3>Sahifa sarlavhasi o'zgaruvchisi</h3>
          <code className="tag">dependency array</code>
        </div>
        <span className="badge mandatory">Majburiy</span>
      </div>
      <p className="desc">
        Input yozing — brauzer yorlig'i real vaqtda o'zgaradi.
      </p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ismingizni kiriting..."
        className="input"
      />
      <p className="hint">
        Joriy title: <strong>{name || "Portfolio"}</strong>
      </p>
    </div>
  );
}

// ─── MASHQ 2: Sekundomer (Stopwatch) ────────────────────────────────────────
function Mashq2() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const reset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const pad = (n) => String(n).padStart(2, "0");
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="mashq-card">
      <div className="mashq-header">
        <span className="mashq-num">02</span>
        <div>
          <h3>Sekundomer (Stopwatch)</h3>
          <code className="tag cleanup">cleanup funksiyasi</code>
        </div>
        <span className="badge mandatory">Majburiy</span>
      </div>
      <p className="desc">
        "Boshlash" → har soniyada +1. "To'xtatish" → cleanup ishlaydi.
      </p>
      <div className="timer-display">
        {pad(mins)}:{pad(secs)}
      </div>
      <div className="btn-row">
        <button
          className="btn green"
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
        >
          ▶ Boshlash
        </button>
        <button
          className="btn red"
          onClick={() => setIsRunning(false)}
          disabled={!isRunning}
        >
          ⏸ To'xtatish
        </button>
        <button className="btn gray" onClick={reset}>
          ↺ Reset
        </button>
      </div>
    </div>
  );
}

// ─── MASHQ 3: Oyna o'lchami kuzatuvchi ──────────────────────────────────────
function Mashq3() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handler = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return (
    <div className="mashq-card">
      <div className="mashq-header">
        <span className="mashq-num">03</span>
        <div>
          <h3>Oyna o'lchami kuzatuvchi</h3>
          <code className="tag fetch">event listener + cleanup</code>
        </div>
        <span className="badge mandatory">Majburiy</span>
      </div>
      <p className="desc">
        Brauzer oynasini torting — o'lchamlar real vaqtda yangilanadi.
      </p>
      <div className="size-display">
        <div className="size-box">
          <span className="size-label">Kenglik</span>
          <span className="size-val">{width}px</span>
        </div>
        <div className="size-sep">×</div>
        <div className="size-box">
          <span className="size-label">Balandlik</span>
          <span className="size-val">{height}px</span>
        </div>
      </div>
    </div>
  );
}

// ─── MASHQ 4: Foydalanuvchi ma'lumotlarini yuklash ──────────────────────────
function Mashq4() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="mashq-card">
      <div className="mashq-header">
        <span className="mashq-num">04</span>
        <div>
          <h3>Foydalanuvchi ma'lumotlarini yuklash</h3>
          <code className="tag fetch">fetch + loading state</code>
        </div>
        <span className="badge mandatory">Majburiy</span>
      </div>
      <p className="desc">
        JSONPlaceholder dan foydalanuvchilar ro'yxati yuklanadi.
      </p>
      {isLoading && <p className="loading">⏳ Yuklanmoqda...</p>}
      {error && <p className="error">❌ Xato: {error}</p>}
      {!isLoading && !error && (
        <ul className="user-list">
          {users.slice(0, 5).map((u) => (
            <li key={u.id} className="user-item">
              <span className="user-name">{u.name}</span>
              <span className="user-meta">
                {u.email} · {u.phone}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ─── MASHQ 5 (Bonus): Qidiruv bilan post yuklash ────────────────────────────
function Mashq5() {
  const [postId, setPostId] = useState(1);
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [postId]);

  return (
    <div className="mashq-card bonus-card">
      <div className="mashq-header">
        <span className="mashq-num">05</span>
        <div>
          <h3>Qidiruv bilan post yuklash</h3>
          <code className="tag fetch">dep array + fetch birga</code>
        </div>
        <span className="badge bonus">Bonus</span>
      </div>
      <p className="desc">
        Post ID o'zgarganda yangi post avtomatik yuklanadi (1–100).
      </p>
      <div className="btn-row">
        <button
          className="btn gray"
          onClick={() => setPostId((p) => Math.max(1, p - 1))}
        >
          ← Oldingi
        </button>
        <span className="post-id">Post #{postId}</span>
        <button
          className="btn gray"
          onClick={() => setPostId((p) => Math.min(100, p + 1))}
        >
          Keyingi →
        </button>
      </div>
      {isLoading && <p className="loading">⏳ Yuklanmoqda...</p>}
      {error && <p className="error">❌ Xato: {error}</p>}
      {post && !isLoading && (
        <div className="post-card">
          <h4 className="post-title">{post.title}</h4>
          <p className="post-body">{post.body}</p>
        </div>
      )}
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Sora:wght@300;400;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Sora', sans-serif;
          background: #0d0d0f;
          color: #e8e6e1;
          min-height: 100vh;
        }

        .app {
          max-width: 760px;
          margin: 0 auto;
          padding: 40px 20px 80px;
        }

        .hero {
          margin-bottom: 48px;
          border-bottom: 1px solid #2a2a2e;
          padding-bottom: 32px;
        }

        .hero-label {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 3px;
          color: #c0392b;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .hero h1 {
          font-size: clamp(36px, 8vw, 60px);
          font-weight: 700;
          line-height: 1.05;
          color: #f0ede8;
        }

        .hero h1 span { color: #e74c3c; font-style: italic; }

        .hero-sub {
          margin-top: 14px;
          font-size: 14px;
          color: #888;
          line-height: 1.6;
        }

        .hero-tags {
          margin-top: 16px;
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .hero-tag {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 4px;
          border: 1px solid;
        }

        .hero-tag.dep { border-color: #3498db; color: #3498db; }
        .hero-tag.cl  { border-color: #e74c3c; color: #e74c3c; }
        .hero-tag.fe  { border-color: #2ecc71; color: #2ecc71; }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: #2a2a2e;
          border: 1px solid #2a2a2e;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 40px;
        }

        .stat {
          background: #111114;
          padding: 20px;
          text-align: center;
        }

        .stat-val {
          font-size: 32px;
          font-weight: 700;
          color: #f0ede8;
          display: block;
        }

        .stat-label {
          font-size: 11px;
          color: #666;
          margin-top: 4px;
          display: block;
          font-family: 'Space Mono', monospace;
        }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 3px;
          color: #555;
          text-transform: uppercase;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .section-label::before {
          content: '';
          display: inline-block;
          width: 24px;
          height: 1px;
          background: #555;
        }

        .mashq-card {
          background: #111114;
          border: 1px solid #222226;
          border-radius: 10px;
          padding: 28px;
          margin-bottom: 16px;
          transition: border-color 0.2s;
        }

        .mashq-card:hover { border-color: #333; }

        .bonus-card { border-color: #2d2010; }
        .bonus-card:hover { border-color: #5c3a0a; }

        .mashq-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 16px;
        }

        .mashq-num {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: #444;
          min-width: 24px;
          padding-top: 3px;
        }

        .mashq-header > div { flex: 1; }

        .mashq-header h3 {
          font-size: 16px;
          font-weight: 600;
          color: #f0ede8;
          margin-bottom: 5px;
        }

        .tag {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          padding: 2px 8px;
          border-radius: 3px;
          border: 1px solid #3498db;
          color: #3498db;
        }

        .tag.cleanup { border-color: #e74c3c; color: #e74c3c; }
        .tag.fetch   { border-color: #2ecc71; color: #2ecc71; }

        .badge {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          padding: 3px 9px;
          border-radius: 4px;
          white-space: nowrap;
        }

        .badge.mandatory { background: #1a2a1a; color: #2ecc71; }
        .badge.bonus     { background: #2d1f0a; color: #f39c12; }

        .desc {
          font-size: 13px;
          color: #888;
          margin-bottom: 18px;
          line-height: 1.5;
          padding-left: 40px;
        }

        .input {
          width: 100%;
          background: #0a0a0c;
          border: 1px solid #2a2a2e;
          border-radius: 6px;
          color: #f0ede8;
          font-family: 'Sora', sans-serif;
          font-size: 14px;
          padding: 10px 14px;
          outline: none;
          transition: border-color 0.2s;
        }

        .input:focus { border-color: #3498db; }

        .hint {
          font-size: 12px;
          color: #555;
          margin-top: 10px;
          font-family: 'Space Mono', monospace;
        }

        .hint strong { color: #3498db; }

        .timer-display {
          font-family: 'Space Mono', monospace;
          font-size: 52px;
          font-weight: 700;
          color: #f0ede8;
          text-align: center;
          margin: 16px 0;
          letter-spacing: 4px;
        }

        .btn-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          align-items: center;
        }

        .btn {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          padding: 8px 16px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          transition: opacity 0.15s, transform 0.1s;
        }

        .btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .btn:not(:disabled):hover { opacity: 0.85; transform: translateY(-1px); }
        .btn:not(:disabled):active { transform: translateY(0); }

        .btn.green { background: #1a3a1a; color: #2ecc71; border: 1px solid #2ecc71; }
        .btn.red   { background: #3a1a1a; color: #e74c3c; border: 1px solid #e74c3c; }
        .btn.gray  { background: #1e1e22; color: #aaa;    border: 1px solid #333; }

        .post-id {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: #f39c12;
          flex: 1;
          text-align: center;
        }

        .size-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin: 12px 0;
        }

        .size-box {
          background: #0a0a0c;
          border: 1px solid #222;
          border-radius: 8px;
          padding: 14px 24px;
          text-align: center;
        }

        .size-label {
          display: block;
          font-size: 10px;
          color: #555;
          font-family: 'Space Mono', monospace;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .size-val {
          display: block;
          font-family: 'Space Mono', monospace;
          font-size: 26px;
          font-weight: 700;
          color: #2ecc71;
        }

        .size-sep {
          font-size: 24px;
          color: #444;
        }

        .loading { color: #f39c12; font-size: 13px; margin-top: 8px; }
        .error   { color: #e74c3c; font-size: 13px; margin-top: 8px; }

        .user-list {
          list-style: none;
          margin-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .user-item {
          background: #0a0a0c;
          border: 1px solid #1e1e22;
          border-radius: 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .user-name { font-size: 14px; font-weight: 600; color: #f0ede8; }
        .user-meta { font-family: 'Space Mono', monospace; font-size: 10px; color: #555; }

        .post-card {
          background: #0a0a0c;
          border: 1px solid #2d2010;
          border-radius: 8px;
          padding: 16px;
          margin-top: 14px;
        }

        .post-title {
          font-size: 14px;
          font-weight: 600;
          color: #f39c12;
          margin-bottom: 8px;
          line-height: 1.4;
          text-transform: capitalize;
        }

        .post-body {
          font-size: 13px;
          color: #777;
          line-height: 1.6;
        }
      `}</style>

      <div className="app">
        <div className="hero">
          <p className="hero-label">— Hooks seriyasi · 2-dars</p>
          <h1>
            use<span>Effect</span>
            <br />
            Hook
          </h1>
          <p className="hero-sub">
            Dependency array, cleanup va fetch — uchta asosiy tushunchani kichik
            mashqlardan boshlab, mini loyihagacha amalda o'rganish.
          </p>
          <div className="hero-tags">
            <span className="hero-tag dep">dependency array</span>
            <span className="hero-tag cl">cleanup</span>
            <span className="hero-tag fe">fetch / API</span>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <span className="stat-val">5</span>
            <span className="stat-label">Kichik mashq</span>
          </div>
          <div className="stat">
            <span className="stat-val">1</span>
            <span className="stat-label">Mini loyiha</span>
          </div>
          <div className="stat">
            <span className="stat-val">5–7</span>
            <span className="stat-label">Soat (taxminan)</span>
          </div>
        </div>

        <p className="section-label">02 — Kichik mashqlar</p>

        <Mashq1 />
        <Mashq2 />
        <Mashq3 />
        <Mashq4 />
        <Mashq5 />
      </div>
    </>
  );
}
