import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BrowsePage from './pages/BrowsePage';
import UploadPage from './pages/UploadPage';
import NoteDetailPage from './pages/NoteDetailPage';
import MyLibraryPage from './pages/MyLibraryPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function AppRoutes() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="page">Loading session...</div>;
  }

  return (
    <>
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route path="/login" element={currentUser ? <Navigate to="/browse" replace /> : <LoginPage />} />
          <Route path="/signup" element={currentUser ? <Navigate to="/browse" replace /> : <SignupPage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/notes/:noteId" element={<ProtectedRoute><NoteDetailPage /></ProtectedRoute>} />
          <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
          <Route path="/library" element={<ProtectedRoute><MyLibraryPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute allowRole="admin"><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/browse" replace />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
