import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import MainPage from './pages/MainPage'
import AboutPage from './pages/AboutPage'
import ProgramsPage from './pages/ProgramsPage'
import ProcessPage from './pages/ProcessPage'
import CasesPage from './pages/CasesPage'
import FaqPage from './pages/FaqPage'
import ContactPage from './pages/ContactPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="programs" element={<ProgramsPage />} />
          <Route path="process" element={<ProcessPage />} />
          <Route path="cases" element={<CasesPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        {/* 예전 B안 시안 링크는 단일 정식 홈페이지 첫 화면으로 보냅니다. */}
        <Route path="v2" element={<Navigate to="/" replace />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
