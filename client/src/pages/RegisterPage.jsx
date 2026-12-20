import { apiRequest } from '../lib/api'
import { useState } from 'react';
import { CircleUser, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import AuthTabs from '../components/auth/AuthTabs.jsx';
import SocialLogin from '../components/auth/SocialLogin.jsx';
import TextField from '../components/ui/TextField.jsx';
import PasswordField from '../components/ui/PasswordField.jsx';
import Button from '../components/ui/Button.jsx';
import Toast from '../components/ui/Toast.jsx';
import { useNavigate } from 'react-router'
import { setToken } from '../lib/token'

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({})

    if (password !== confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }

    setIsSubmitting(true)

    try {
      const result = await apiRequest('/auth/register', {
        method: 'POST',
        body: { name, email, password },
      })
      setToken(result.token)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      if (error.errors) {
        setErrors({
          name: error.errors.name?.[0],
          email: error.errors.email?.[0],
          password: error.errors.password?.[0],
        })
      } else {
        showNotice(error.message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const showNotice = (message) => {
    setNotice(message)
    setTimeout(() => setNotice(''), 3000);
  };

  const showComingSoon = () => {
    setNotice('This feature is coming soon.');
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <AuthLayout formPosition="right">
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
          error={errors.name}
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
          error={errors.email}
        />

        <PasswordField
          label="Password"
          name="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />

        <PasswordField
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Repeat your password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          error={errors.confirmPassword}
        />

        <div className="flex justify-center pt-2">
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating account...' : 'Start Journaling'}</Button>
        </div>
      </form>

      <SocialLogin onSelect={showComingSoon} />

      <Toast message={notice} />
    </AuthLayout>
  )
}

export default RegisterPage;