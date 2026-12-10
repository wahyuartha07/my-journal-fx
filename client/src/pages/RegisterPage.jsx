import AuthLayout from '../components/auth/AuthLayout.jsx';
import AuthTabs from '../components/auth/AuthTabs.jsx';
import registerImage from '../assets/auth-register.png';

function RegisterPage() {
  return (
    <AuthLayout image={registerImage} imagePosition="left">
      <AuthTabs />
      <p className="mt-8 text-center text-muted">Register form goes here.</p>
    </AuthLayout>
  );
}

export default RegisterPage;