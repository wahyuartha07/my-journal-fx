import logo from '../../assets/logo.svg'
import authBackground from '../../assets/auth-bg.png'

function AuthLayout({ formPosition = 'left', children }) {
  const isFormRight = formPosition === 'right'

  return (
    <main className="relative min-h-screen">
      <img
        src={authBackground}
        alt=""
        style={{ viewTransitionName: 'auth-bg' }}
        className={`fixed inset-y-0 hidden h-full w-[108%] max-w-none object-cover lg:block ${isFormRight ? '-left-[6%]' : '-left-[2%]'
          }`}
      />

      <section
        style={{ viewTransitionName: 'auth-panel' }}
        className={`relative z-10 flex h-screen w-full items-start justify-center overflow-y-auto bg-white px-6 pt-[12vh] pb-12 [scrollbar-gutter:stable] sm:px-8 lg:w-1/2 lg:shadow-2xl ${isFormRight ? 'lg:ml-auto' : ''
          }`}
      >
        <div className="w-full max-w-md">
          <div style={{ viewTransitionName: 'auth-header' }}>
            <div className="flex items-center justify-center gap-3">
              <img src={logo} alt="" className="h-12 w-12" />
              <span className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
                My Journal Fx
              </span>
            </div>
            <p className="mt-3 text-center text-lg text-ink">
              Welcome to Your Journal & Education!
            </p>
          </div>

          <div className="mt-10" style={{ viewTransitionName: 'auth-content' }}>
            {children}
          </div>
        </div>
      </section>
    </main>
  )
}

export default AuthLayout