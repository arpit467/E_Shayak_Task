import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TrackerProvider } from './context/TrackerContext';
import { AppLayout } from './components/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { TrackingPage } from './pages/TrackingPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { UpdatesPage } from './pages/UpdatesPage';
import { ActionsPage } from './pages/ActionsPage';
import { SupportPage } from './pages/SupportPage';
import { MetricsPage } from './pages/MetricsPage';

export function App() {
  return (
    <TrackerProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/updates" element={<UpdatesPage />} />
            <Route path="/actions" element={<ActionsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/metrics" element={<MetricsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TrackerProvider>
  );
}

export default App;
