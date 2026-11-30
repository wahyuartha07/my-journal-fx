import { useEffect, useState } from 'react';

function App() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((json) => setHealth(json.data))
      .catch(() => setHealth(null));
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="bg-white border border-line rounded-xl p-8 w-96">
        <h1 className="font-heading text-3xl font-semibold text-primary">
          My Journal Fx
        </h1>
        <p className="text-muted mt-2">Frontend to backend connection</p>

        <p className="mt-6">
          API status:{' '}
          <span
            className={
              health ? 'text-success font-semibold' : 'text-danger font-semibold'
            }
          >
            {health ? health.status : 'not connected'}
          </span>
        </p>
      </div>
    </main>
  );
}

export default App;