
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import WheelPage from './pages/WheelPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import BabyNameGeneratorWheel from './pages/BabyNameGeneratorWheel'
import CustomWheelOfNames from './pages/CustomWheelOfNames'
import NamePickerPage from './pages/NamePickerPage'
import { namePickerEs } from './i18n/content/namePickerEs'
import ClassSpinnerPage from './pages/ClassSpinnerPage'
import CalculatorRoute from './pages/calculators/load'
import { tools } from './data/tools'
import SharedWheelPage from './pages/SharedWheelPage'
import NumberWheelPage from './pages/NumberWheelPage'
import TeamGeneratorPage from './pages/TeamGeneratorPage'
import SecretSantaPage from './pages/SecretSantaPage'
import SecretSantaQuestionnairePage from './pages/SecretSantaQuestionnairePage'
import RockPaperScissorsPage from './pages/RockPaperScissorsPage'
import EmbedWheelPage from './pages/EmbedWheelPage'
import GiveawayPage from './pages/GiveawayPage'
import TriviaGeneratorPage from './pages/TriviaGeneratorPage'
import NounGeneratorPage from './pages/NounGeneratorPage'
import HubPage from './pages/HubPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      {/* Embedded wheels have no site header or footer */}
      <Route path="/embed/:category" element={<EmbedWheelPage />} />
      <Route path="*" element={<SiteRoutes />} />
    </Routes>
  )
}

function SiteRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/wheel/:category" element={<WheelPage />} />
        <Route path="/wheel-of-names" element={<NamePickerPage />} />
        {/* Localised pages. Each one is a real, separately prerendered URL with its own
            hreflang set; they are not client-side language swaps. */}
        <Route path="/es/wheel-of-names" element={<NamePickerPage content={namePickerEs} />} />
        {['/calculators', ...tools.map(t => t.path)].map(path => <Route key="calculators" path={path} element={<CalculatorRoute />} />)}
        <Route path="/class-spinner" element={<ClassSpinnerPage />} />
        <Route path="/baby-name-wheel" element={<BabyNameGeneratorWheel />} />
        <Route path="/custom-wheel-of-names" element={<CustomWheelOfNames />} />
        <Route path="/w/:id" element={<SharedWheelPage />} />
        <Route path="/number-wheel" element={<NumberWheelPage />} />
        <Route path="/team-generator" element={<TeamGeneratorPage />} />
        <Route path="/secret-santa" element={<SecretSantaPage />} />
        <Route path="/secret-santa-questionnaire" element={<SecretSantaQuestionnairePage />} />
        <Route path="/rock-paper-scissors" element={<RockPaperScissorsPage />} />
        <Route path="/giveaway" element={<GiveawayPage />} />
        <Route path="/random-trivia-generator" element={<TriviaGeneratorPage />} />
        <Route path="/random-noun-generator" element={<NounGeneratorPage />} />
        <Route path="/random-nfl-team-generator" element={<WheelPage slug="nfl-team" />} />
        <Route path="/giveaway/:id" element={<GiveawayPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/hub" element={<HubPage />} />
        <Route path="/wheels" element={<HubPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}

export default App
