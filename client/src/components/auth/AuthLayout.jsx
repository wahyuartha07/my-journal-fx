import logo from '../../assets/logo.svg'

function AuthLayout({ image, imagePosition = 'right', children }) {
  const isImageLeft = imagePosition === 'left';

  return (
    <main className="flex min-h-screen bg-white">
      <section
        className={`flex w-1/2 items-center justify-center px-8 py-12 ${isImageLeft ? 'order-2' : 'order-1'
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

      <section
        className={`sticky top-0 h-screen w-1/2 ${isImageLeft ? 'order-1' : 'order-2'
          }`}
      ><img src={image} alt="" className="h-full w-full object-cover" /></section>
    </main>
  );
}

export default AuthLayout;