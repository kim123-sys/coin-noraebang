// CoinKaraoke_Startups_Website_React.jsx
// React single-file app (default export) using Tailwind styling.
// How to use:
// 1) Create a new React app (Vite or Create React App). Example with Vite:
//    npm create vite@latest coin-karaoke --template react
//    cd coin-karaoke
//    npm install
// 2) Install react-router-dom and framer-motion (optional):
//    npm install react-router-dom framer-motion
// 3) Tailwind: this file uses Tailwind utility classes. If your starter doesn't have Tailwind,
//    follow Tailwind docs to install it. (In many previews Tailwind is available already.)
// 4) Replace src/App.jsx with this file, or import this component into your routing.
// 5) Deploy to Vercel or Netlify (connect repo, deploy). Contact form uses FormSubmit.co for demo.

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Accent = ({ children }) => <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00eaff] via-[#ff00a6] to-[#9b59ff]">{children}</span>;

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

function Navbar() {
  return (
    <header className="w-full fixed top-0 left-0 z-40 bg-black/60 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00eaff] to-[#ff00a6] flex items-center justify-center text-black font-bold">CK</div>
          <div className="text-white font-semibold">CoinKaraoke <span className="text-sm text-gray-300">창업대행</span></div>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/">홈</NavLink>
          <NavLink to="/services">서비스</NavLink>
          <NavLink to="/cases">성공사례</NavLink>
          <NavLink to="/process">절차</NavLink>
          <NavLink to="/contact">문의</NavLink>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden md:inline-block px-4 py-2 rounded-full bg-gradient-to-r from-[#00eaff] to-[#ff00a6] text-black font-medium">무료 상담</Link>
          <button className="md:hidden text-white" onClick={() => { const el = document.getElementById('mobile-menu'); el?.classList.toggle('hidden'); }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
      <div id="mobile-menu" className="md:hidden hidden px-6 pb-6">
        <div className="flex flex-col gap-3">
          <MobileLink to="/">홈</MobileLink>
          <MobileLink to="/services">서비스</MobileLink>
          <MobileLink to="/cases">성공사례</MobileLink>
          <MobileLink to="/process">절차</MobileLink>
          <MobileLink to="/contact">문의</MobileLink>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} className="text-gray-200 hover:text-white transition">{children}</Link>
  );
}
function MobileLink({ to, children }) {
  return (
    <Link to={to} className="block text-white py-2 border-b border-white/10" onClick={() => { document.getElementById('mobile-menu')?.classList.add('hidden'); }}>{children}</Link>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00eaff] to-[#ff00a6] flex items-center justify-center text-black font-bold">CK</div>
            <div className="text-white font-semibold">CoinKaraoke 창업대행</div>
          </div>
          <p className="text-sm">입지·인테리어·장비·마케팅까지 한 번에. 예비 창업자 맞춤형 원스톱 서비스.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">페이지</h4>
          <ul className="text-sm space-y-2">
            <li><Link to="/">홈</Link></li>
            <li><Link to="/services">서비스</Link></li>
            <li><Link to="/cases">성공사례</Link></li>
            <li><Link to="/process">절차</Link></li>
            <li><Link to="/contact">문의</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">연락처</h4>
          <p className="text-sm">서울시 예시구 예시동 123-45</p>
          <p className="text-sm">전화: 010-1234-5678</p>
          <p className="text-sm">이메일: hello@coinkaraoke.example</p>
        </div>
      </div>
      <div className="border-t border-white/5 mt-8 pt-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} CoinKaraoke. All rights reserved.</div>
    </footer>
  );
}

function Hero() {
  return (
    <section className="min-h-[60vh] flex items-center" style={{ background: 'linear-gradient(180deg,#080808 0%, rgba(0,0,0,0.6) 100%)' }}>
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">코인노래방 창업, <Accent>시작부터 성공까지</Accent></h1>
          <p className="mt-6 text-gray-300 max-w-xl">입지 선정 · 인테리어 · 장비 설치 · 홍보까지. 경험 많은 전문가 팀이 원스톱으로 도와드립니다. 빠른 오픈, 안정적 매출 설계를 약속합니다.</p>
          <div className="mt-8 flex gap-4">
            <Link to="/contact" className="px-5 py-3 rounded-full bg-gradient-to-r from-[#00eaff] to-[#ff00a6] text-black font-medium">무료 상담 신청</Link>
            <Link to="/services" className="px-5 py-3 rounded-full border border-white/10 text-white">서비스 보기</Link>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-gray-400">
            <div>
              <div className="text-white font-semibold">오픈까지 평균</div>
              <div>4~6주</div>
            </div>
            <div>
              <div className="text-white font-semibold">평균 초기 투자</div>
              <div>4,000만 ~ 1억 원</div>
            </div>
          </div>
        </div>
        <div className="flex-1 w-full">
          <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-lg bg-gray-800">
            <img src="https://images.unsplash.com/photo-1550534794-9f99e3ad4f7d?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=example" alt="karaoke" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    { title: '입지분석', desc: '상권 데이터 기반 적정 입지 추천 및 수익성 분석.' },
    { title: '인테리어', desc: '모던하고 효율적인 동선 설계, 맞춤형 인테리어 시공.' },
    { title: '장비설치', desc: '최신 노래방 장비, 결제 시스템(코인/QR) 설치 지원.' },
    { title: '마케팅', desc: '오픈 전후 온라인·오프라인 맞춤 마케팅 실행.' }
  ];
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white">우리의 서비스</h2>
        <p className="text-gray-400 mt-3 max-w-2xl">코인노래방 창업의 모든 단계를 전문가가 대행합니다. 각 항목은 창업주 상황에 맞춰 유연하게 조정됩니다.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {items.map((it) => (
            <div key={it.title} className="bg-gray-900 p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#00eaff] to-[#ff00a6] flex items-center justify-center font-semibold text-black mb-4">★</div>
              <h3 className="text-xl font-semibold text-white">{it.title}</h3>
              <p className="text-gray-400 mt-2">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases() {
  const cases = [
    { name: '홍대점', img: 'https://images.unsplash.com/photo-1508319988890-8a6b4d0f6f8f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=example', text: '오픈 3개월만에 월매출 1,200만원 달성' },
    { name: '강남점', img: 'https://images.unsplash.com/photo-1542219550-6c3b0b6c5a4b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=example', text: '프리미엄 콘셉트로 고정고객 확보' }
  ];
  return (
    <section className="py-20 bg-black/60">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white">성공 사례</h2>
        <p className="text-gray-400 mt-3 max-w-2xl">실제 오픈 사례와 수치 기반 리포트 일부를 공개합니다.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cases.map((c) => (
            <div key={c.name} className="rounded-lg overflow-hidden bg-gray-900 shadow-md">
              <img src={c.img} alt={c.name} className="w-full h-56 object-cover" />
              <div className="p-5">
                <div className="font-semibold text-white">{c.name}</div>
                <div className="text-gray-400 mt-2">{c.text}</div>
                <div className="mt-4 text-sm text-gray-500">간단 리포트: 투자 회수 기간 10~14개월 (평균), 가동률 60~75%.</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { title: '상담', detail: '상세 요구사항 확인 및 예비 타당성 검토 (무료)' },
    { title: '입지 선정', detail: '상권·임대료·경쟁업체 분석' },
    { title: '계약·설계', detail: '계약 체결 후 인테리어 설계 진행' },
    { title: '시공·장비', detail: '시공 및 장비 설치, 테스트' },
    { title: '오픈·운영', detail: '오픈 지원 및 초기 마케팅 운영' }
  ];
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-white">
        <h2 className="text-3xl font-bold">창업 절차</h2>
        <p className="text-gray-400 mt-2">단계별로 명확한 일정과 역할 분담을 드립니다.</p>
        <div className="mt-8 space-y-6">
          {steps.map((s, i) => (
            <div key={s.title} className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-white font-bold">{i+1}</div>
              <div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-gray-400">{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="py-20 bg-black/60">
      <div className="max-w-4xl mx-auto px-6 text-white">
        <h2 className="text-3xl font-bold">문의 및 상담 신청</h2>
        <p className="text-gray-400 mt-2">빠른 상담을 원하시면 아래 양식을 작성해주세요. (무료)</p>
        <div className="mt-8 bg-gray-900 p-6 rounded-lg shadow-md">
          <form action="https://formsubmit.co/your@email.com" method="POST">
            <input type="hidden" name="_captcha" value="false" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="name" required className="p-3 rounded bg-black/40 border border-white/10" placeholder="이름" />
              <input name="phone" required className="p-3 rounded bg-black/40 border border-white/10" placeholder="연락처" />
            </div>
            <textarea name="message" required className="w-full mt-4 p-3 rounded bg-black/40 border border-white/10" rows={6} placeholder="문의 내용"></textarea>
            <div className="mt-4 flex items-center gap-3">
              <button type="submit" className="px-5 py-3 rounded-full bg-gradient-to-r from-[#00eaff] to-[#ff00a6] text-black font-medium">상담 신청</button>
              <a href="tel:01012345678" className="text-sm text-gray-400">전화로 문의하기: 010-1234-5678</a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function PageWrapper({ children }) {
  return (
    <main className="pt-24 pb-12 min-h-screen text-white bg-black">{children}</main>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTopOnNavigate />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<PageWrapper><Hero /><Services /><Cases /><Process /><Contact /></PageWrapper>} />
          <Route path="/services" element={<PageWrapper><div className="max-w-6xl mx-auto px-6 py-20"><Services /></div></PageWrapper>} />
          <Route path="/cases" element={<PageWrapper><div className="max-w-6xl mx-auto px-6 py-20"><Cases /></div></PageWrapper>} />
          <Route path="/process" element={<PageWrapper><div className="max-w-6xl mx-auto px-20 py-20"><Process /></div></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><div className="max-w-4xl mx-auto px-6 py-20"><Contact /></div></PageWrapper>} />
          <Route path="*" element={<PageWrapper><div className="max-w-4xl mx-auto px-6 py-20 text-center"><h2 className="text-2xl">페이지를 찾을 수 없습니다.</h2><Link to="/" className="mt-6 inline-block">홈으로 이동</Link></div></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </Router>
  );
}
