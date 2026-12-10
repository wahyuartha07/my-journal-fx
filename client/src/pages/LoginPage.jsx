import AuthLayout from '../components/auth/AuthLayout.jsx';
import AuthTabs from '../components/auth/AuthTabs.jsx';
import loginImage from '../assets/auth-login.png';

function LoginPage() {
  return (
    <AuthLayout image={loginImage} imagePosition="right">
      <AuthTabs />
      <p className="mt-8 text-center text-muted">Login form goes here.</p>
    </AuthLayout>
  );
}

export default LoginPage;