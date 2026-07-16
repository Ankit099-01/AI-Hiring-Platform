function DashboardLayout({ sidebar, children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64">
        {sidebar}
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1">

        {/* Top Navbar */}
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200 px-8 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-gray-800">
            AI Hiring Platform
          </h1>

          <div className="flex items-center gap-6">

            {/* Notification */}
            <button className="text-2xl hover:scale-110 transition">
              🔔
            </button>

            {/* Profile */}
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                A
              </div>

              <div>
                <p className="font-semibold">
                  Ankit Singh
                </p>

                <p className="text-sm text-gray-500">
                  Candidate
                </p>
              </div>

            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;