import { useState } from 'react';
import { Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import AuthTabs from '../components/auth/AuthTabs.jsx';
import SocialLogin from '../components/auth/SocialLogin.jsx';
import TextField from '../components/ui/TextField.jsx';
import PasswordField from '../components/ui/PasswordField.jsx';
import Button from '../components/ui/Button.jsx';
import loginImage from '../assets/auth-login.png';
import Toast from '../components/ui/Toast.jsx';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ email, password });
  };

    const showComingSoon = () => {
    setNotice('This feature is coming soon.');
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <AuthLayout image={loginImage} imagePosition="right">
      <AuthTabs />

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <TextField
          label="Email"
          icon={Mail}
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <PasswordField
          label="Password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button
          type="button"
          onClick={showComingSoon}
          className="text-xs text-ink underline"
        >
          Forgot Password
        </button>

        <div className="flex justify-center pt-2">
          <Button type="submit">Login</Button>
        </div>
      </form>

      <SocialLogin onSelect={showComingSoon} />

      <Toast message={notice} />
    </AuthLayout>
  );
}

export default LoginPage;