import googleIcon from '../../assets/google.svg';
import appleIcon from '../../assets/apple.svg';
import xIcon from '../../assets/x.svg';

const providers = [
  { name: 'Google', icon: googleIcon },
  { name: 'Apple', icon: appleIcon },
  { name: 'X', icon: xIcon },
];

function SocialLogin({ onSelect }) {
  return (
    <div className="mt-8 text-center">
      <p className="text-sm text-ink">Or continue with social account</p>

      <div className="mt-4 flex justify-center gap-6">
        {providers.map((provider) => (
          <button
            key={provider.name}
            type="button"
            onClick={onSelect}
            aria-label={`Continue with ${provider.name}`}
            className="rounded-md p-1 transition-opacity hover:opacity-70"
          >
            <img src={provider.icon} alt="" className="h-9 w-9" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default SocialLogin;