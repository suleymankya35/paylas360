import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ItemsProvider } from './context/ItemsContext';
import LoginPage from './components/LoginPage';
import Header from './components/Header';
import HomePage from './components/HomePage';
import AddItemPage from './components/AddItemPage';
import MessagesPage from './components/MessagesPage';
import ProfilePage from './components/ProfilePage';

function AppContent() {
  const { isLoggedIn } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const navigateTo = (page: string) => setCurrentPage(page);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            searchQuery={searchQuery}
            onNavigateMessages={() => navigateTo('messages')}
            onNavigateAdd={() => navigateTo('add')}
          />
        );
      case 'add':
        return <AddItemPage onSuccess={() => navigateTo('home')} />;
      case 'messages':
        return <MessagesPage />;
      case 'profile':
        return <ProfilePage onNavigateAdd={() => navigateTo('add')} />;
      default:
        return (
          <HomePage
            searchQuery={searchQuery}
            onNavigateMessages={() => navigateTo('messages')}
            onNavigateAdd={() => navigateTo('add')}
          />
        );
    }
  };

  return (
    <ItemsProvider>
      <div className="min-h-screen bg-gray-50/50">
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <main>{renderPage()}</main>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-50">
          <div className="flex items-center justify-around py-2 px-2">
            {[
              { id: 'home', icon: '🏠', label: 'Ana Sayfa' },
              { id: 'add', icon: '➕', label: 'Ekle' },
              { id: 'messages', icon: '💬', label: 'Mesajlar' },
              { id: 'profile', icon: '👤', label: 'Profil' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all ${
                  currentPage === item.id
                    ? 'text-emerald-600'
                    : 'text-gray-400'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </ItemsProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
