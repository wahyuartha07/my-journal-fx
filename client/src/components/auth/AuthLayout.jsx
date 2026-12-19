import logo from '../../assets/logo.svg';
import authBackground from '../../assets/auth-bg.png';

function AuthLayout({ formPosition = 'left', children }) {
  const isFormRight = formPosition === 'right';

  return (
    <main className="relative min-h-screen">
      <img
        src={authBackground}
        alt=""
        className="fixed inset-0 h-full w-full object-cover"
      />

      <section
        style={{ viewTransitionName: 'auth-form' }}
        className={`relative z-10 flex min-h-screen w-1/2 items-center justify-center bg-white px-8 py-12 ${
          isFormRight ? 'ml-auto' : ''
        }`}
      >
        <div className="w-full max-w-md">
          <div className="flex items-center justify-center gap-3">
            <img src={logo} alt="" className="h-12 w-12" />
            <span className="font-heading text-4xl font-semibold text-ink">
              My Journal Fx
            </span>
          </div>
          <p className="mt-3 text-center text-lg text-ink">
            Welcome to Your Journal & Education!
          </p>

          <div className="mt-10">{children}</div>
        </div>
      </section>
    </main>
  );
}

export default AuthLayout;