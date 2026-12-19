import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main className="p-10">
      <h1 className="font-heading text-3xl font-semibold">404</h1>
      <p className="mt-2 text-muted">Page not found.</p>
      <Link to="/" className="mt-4 inline-block text-primary underline">
        Back to home
      </Link>
    </main>
  );
}

export default NotFoundPage;