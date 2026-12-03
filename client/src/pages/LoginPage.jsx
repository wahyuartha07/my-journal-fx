import { Link } from 'react-router';

function LoginPage() {
    return (
        <main className="p-10">
            <h1 className="font-heading text-3xl font-semibold">Login</h1>
            <p className="mt-2 text-muted">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary underline">
                    Register here
                </Link>
            </p>
            <Link to="/" className="mt-4 inline-block text-primary underline">
                Back to home
            </Link>
        </main>
    );
}

export default LoginPage;