import { useState } from 'react';
import { CircleUser, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import AuthTabs from '../components/auth/AuthTabs.jsx';
import SocialLogin from '../components/auth/SocialLogin.jsx';
import TextField from '../components/ui/TextField.jsx';
import PasswordField from '../components/ui/PasswordField.jsx';
import Button from '../components/ui/Button.jsx';
import registerImage from '../assets/auth-register.png';
import Toast from '../components/ui/Toast.jsx';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setConfirmError('Passwords do not match');
      return;
    }

    setConfirmError('');
    console.log({ name, email, password });
  };

   const showComingSoon = () => {
    setNotice('This feature is coming soon.');
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <AuthLayout image={registerImage} imagePosition="left">
      <AuthTabs />

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <TextField
          label="Full Name"
          icon={CircleUser}
          type="text"
          name="name"
          placeholder="Your full name"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        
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
          placeholder="At least 8 characters"
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <PasswordField
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Repeat your password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value
          )}
          error={confirmError}
        />

        <div className="flex justify-center pt-2">
          <Button type="submit">Start Journaling</Button>
        </div>
      </form>

      <SocialLogin onSelect={showComingSoon} />

      <Toast message={notice} />
    </AuthLayout>
  )
}

export default RegisterPage;