import { Link } from 'react-router';

function LandingPage() {
  return (
    <main className="p-10">
      <h1 className="font-heading text-4xl font-semibold text-primary">
        My Journal Fx
      </h1>
      <p className="mt-2 text-muted">Landing page (coming soon)</p>

      <div className="mt-6 flex gap-4">
        <Link to="/login" className="text-primary underline">
          Login
        </Link>
        <Link to="/register" className="text-primary underline">
          Register
        </Link>
      </div>
    </main>
  );
}

export default LandingPage;