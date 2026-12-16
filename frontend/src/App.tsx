import { useEffect } from 'react';
import { AppRoutes } from './routes/AppRoutes';
import { syncAllFromBackend } from './hooks/useSyncedData';

export function App() {
  useEffect(() => {
    syncAllFromBackend();
  }, []);

  return <AppRoutes />;
}

export default App;
