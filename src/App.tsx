import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import LeadershipPage from './pages/LeadershipPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import BusinessUpdatesPage from './pages/BusinessUpdatesPage';
import { PeopleDirectoryPage, PersonProfilePage } from './pages/PeoplePage';
import RecognitionPage from './pages/RecognitionPage';
import CalendarPage from './pages/CalendarPage';
import KnowledgeHubPage from './pages/KnowledgeHubPage';
import GalleryPage from './pages/GalleryPage';
import ForumPage from './pages/ForumPage';
import LeaderboardPage from './pages/LeaderboardPage';
import OrgChartPage from './pages/OrgChartPage';
import AdminConsolePage from './pages/AdminConsolePage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/business" element={<BusinessUpdatesPage />} />
              <Route path="/people" element={<PeopleDirectoryPage />} />
              <Route path="/people/:id" element={<PersonProfilePage />} />
              <Route path="/org-chart" element={<OrgChartPage />} />
              <Route path="/recognition" element={<RecognitionPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/knowledge" element={<KnowledgeHubPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/forum" element={<ForumPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/admin" element={<AdminConsolePage />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
