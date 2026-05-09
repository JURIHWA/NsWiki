import { Routes, Route, Link, useNavigate } from 'react-router-dom'

const discussions = [
  { id: 1, title: '고대 상징과 철학', likes: 842 },
  { id: 2, title: '현대 담론과 인간 의식', likes: 510 },
]

function Layout({ children }) {
  return (
    <div className="app">
      {children}

      <nav className="tabbar">
        <Link to="/">🏠 홈</Link>
        <Link to="/summary">📜 담론 요약</Link>
        <Link to="/debate">⚖️ 찬반 의견</Link>
      </nav>
    </div>
  )
}

function Home() {
  return (
    <Layout>
      <div className="hero">
        <h1>N의 위키</h1>
        <p>앤티크 담론 아카이브</p>
      </div>

      <section className="glass">
        <h2>🔥 좋아요 많은 담론</h2>

        {discussions.map(item => (
          <div className="item" key={item.id}>
            <div>
              <strong>{item.title}</strong>
              <p>좋아요 {item.likes}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="glass">
        <h2>🕰 최근 담론</h2>

        <Link className="cardLink" to="/summary/1">
          최근 담론 요약 게시글 보기
        </Link>

        <Link className="cardLink" to="/summary/2">
          철학 토론 기록 보기
        </Link>
      </section>
    </Layout>
  )
}

function Summary() {
  return (
    <Layout>
      <section className="glass">
        <h2>📜 담론 요약</h2>

        <Link className="cardLink" to="/summary/1">
          최근 담론 요약
        </Link>

        <Link className="cardLink" to="/summary/2">
          역사적 논쟁 정리
        </Link>
      </section>
    </Layout>
  )
}

function SummaryDetail() {
  const navigate = useNavigate()

  return (
    <Layout>
      <section className="glass">
        <h2>최근 담론 요약</h2>

        <p>
          인간의 의식과 상징 체계에 대한 토론을 정리한 게시글입니다.
        </p>

        <div className="buttons">
          <button onClick={() => navigate('/summary')}>
            ← 게시판 리스트
          </button>

          <button onClick={() => navigate('/')}>
            🏠 홈
          </button>
        </div>
      </section>
    </Layout>
  )
}

function Debate() {
  return (
    <Layout>
      <section className="glass">
        <h2>⚖️ 찬반 의견</h2>

        <div className="debate">
          <div className="side">
            <h3>찬성</h3>
            <p>상징은 시대를 넘어 인간을 연결한다.</p>
          </div>

          <div className="side">
            <h3>반대</h3>
            <p>과도한 해석은 의미 왜곡이 될 수 있다.</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/summary" element={<Summary />} />
      <Route path="/summary/:id" element={<SummaryDetail />} />
      <Route path="/debate" element={<Debate />} />
    </Routes>
  )
}