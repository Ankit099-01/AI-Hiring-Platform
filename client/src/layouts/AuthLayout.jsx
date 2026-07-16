function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          {title}
        </h1>

        <p className="text-gray-500 text-center mb-6">
          {subtitle}
        </p>

        {children}

      </div>
    </div>
  );
}

export default AuthLayout;