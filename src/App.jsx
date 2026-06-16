import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Posts } from './components/Posts';
import { Products } from './components/Products';
import { Users } from './components/Users';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const { isDark } = useTheme();

  return (
    <div className={isDark ? 'dark' : ''}>
      <div style={{ minHeight: '100vh', backgroundColor: isDark ? '#111827' : '#ffffff', color: isDark ? '#f3f4f6' : '#1f2937', transition: 'background-color 0.3s, color 0.3s' }}>
        <Navbar />
        
        <main>
          <div className="page-header">
            <h1 className="page-title">
              Multi-API Dashboard
            </h1>
            <p className="page-subtitle">
              Fetching and displaying data from multiple public APIs using React Query
            </p>
          </div>

          <div className="content-space">
            {/* Posts Section */}
            <section>
              <Posts isDark={isDark} />
            </section>

            {/* Products Section */}
            <section>
              <Products isDark={isDark} />
            </section>

            {/* Users Section */}
            <section>
              <Users isDark={isDark} />
            </section>
          </div>

          {/* Footer */}
          <footer>
            <p>Built with React Query, Vite, and Modern CSS</p>
            <p className="footer-small">
              APIs: JSONPlaceholder • Fake Store API • Random User API
            </p>
          </footer>
        </main>
      </div>

      {/* React Query DevTools */}
      <ReactQueryDevtools initialIsOpen={false} />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
