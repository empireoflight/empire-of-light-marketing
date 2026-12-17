import { Navigate, Route, Routes } from 'react-router-dom'
import { ScrollToTop } from './components/ScrollToTop'

import HomePage from './pages/HomePage'
import ThesisPage from './pages/ThesisPage'
import NewsletterNewYearPage from './pages/NewsletterNewYearPage'
import LivingProofPage from './pages/LivingProofPage'
import TeamsPage from './pages/TeamsPage'
import NowWhatCohortPage from './pages/NowWhatCohortPage'
import AboutPage from './pages/AboutPage'
import AdvisoryPage from './pages/AdvisoryPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import LetsChatPage from './pages/LetsChatPage'
import EventOfferPage from './pages/EventOfferPage'
import HolidayGamePage from './pages/HolidayGamePage'
import ArtPage from './pages/ArtPage'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/thesis" element={<ThesisPage />} />
        <Route path="/living-proof" element={<LivingProofPage />} />
        <Route path="/origin-story" element={<Navigate to="/living-proof" replace />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/new-earth-incubator" element={<NowWhatCohortPage />} />
        <Route path="/now-what-cohort" element={<Navigate to="/new-earth-incubator" replace />} />
        <Route path="/unmasking-cohort" element={<Navigate to="/new-earth-incubator" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/advisory" element={<AdvisoryPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/lets-chat" element={<LetsChatPage />} />
        <Route path="/holiday" element={<Navigate to="/" replace />} />
        <Route path="/newsletter/new-year-new-earth" element={<NewsletterNewYearPage />} />
        <Route path="/art" element={<ArtPage />} />
        <Route path="/holiday-game" element={<HolidayGamePage />} />
        <Route path="/event" element={<EventOfferPage />} />
        <Route path="/event/:slug" element={<EventOfferPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
