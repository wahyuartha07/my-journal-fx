import { Link } from 'react-router';

function RegisterPage() {
    return (
        <main className="p-10">
            <h1 className="font-heading text-3xl font-semibold">Register</h1>
            <p className="mt-2 text-muted">
                Already have an account?{' '}
                <Link to="/login" className="text-primary underline">
                    Login here
                </Link>
            </p>
            <Link to="/" className="mt-4 inline-block text-primary underline">
                Back to home
            </Link>
        </main>
    );
}

export default RegisterPage;