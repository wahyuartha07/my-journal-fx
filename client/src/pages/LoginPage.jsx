import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useNavigate } from 'react-router'
import { apiRequest } from '../lib/api'
import { setToken } from '../lib/token'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/auth/AuthLayout.jsx';
import AuthTabs from '../components/auth/AuthTabs.jsx';
import SocialLogin from '../components/auth/SocialLogin.jsx';
import TextField from '../components/ui/TextField.jsx';
import PasswordField from '../components/ui/PasswordField.jsx';
import Button from '../components/ui/Button.jsx';
import Toast from '../components/ui/Toast.jsx';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({})
    setIsSubmitting(true)

    try {
      const result = await apiRequest('/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      setToken(result.data.token, result.data.user)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      if (error.status === 401) {
        setErrors({ form: error.message })
      } else if (error.errors) {
        setErrors({
          email: error.errors.email?.[0],
          password: error.errors.password?.[0],
        })
      } else {
        showNotice(error.message)
      }
    } finally {
      setIsSubmitting(false)
    }
  };

  const showNotice = (message) => {
    setNotice(message)
    setTimeout(() => setNotice(''), 3000)
  }

  const showComingSoon = () => {
    setNotice('This feature is coming soon.');
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <AuthLayout>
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
          error={errors.email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <PasswordField
          label="Password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          value={password}
          error={errors.password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button
          type="button"
          onClick={showComingSoon}
          className="text-xs text-ink underline"
        >
          Forgot Password
        </button>

        {errors.form && (
          <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-center text-sm text-danger">
            {errors.form}
          </p>
        )}

        <div className="flex justify-center pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
        </div>
      </form>

      <SocialLogin onSelect={showComingSoon} />

      <Toast message={notice} />
    </AuthLayout>
  );
}

export default LoginPage;