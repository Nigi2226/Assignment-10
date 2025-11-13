import { Suspense } from 'react';
import AppLayout from './layouts/AppLayout';

function App() {
  return (
    <Suspense fallback={<div className="container">Loading...</div>}>
      <AppLayout />
    </Suspense>
  );
}

export default App;

