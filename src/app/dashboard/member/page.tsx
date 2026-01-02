export default function MemberDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-10">

      {/* Header */}
      <header className="mb-10">
        <h1 className="text-3xl font-bold">
          Member Dashboard
        </h1>
        <p className="text-gray-600">
          Track your submissions and publishing status
        </p>
      </header>

      {/* Info Cards */}
      <section className="grid gap-6 md:grid-cols-3 mb-10">
        <div className="bg-white border rounded p-6">
          <h2 className="text-sm text-gray-500 mb-2">
            My Submissions
          </h2>
          <p className="text-2xl font-bold">4</p>
        </div>

        <div className="bg-white border rounded p-6">
          <h2 className="text-sm text-gray-500 mb-2">
            Published
          </h2>
          <p className="text-2xl font-bold">2</p>
        </div>

        <div className="bg-white border rounded p-6">
          <h2 className="text-sm text-gray-500 mb-2">
            Under Review
          </h2>
          <p className="text-2xl font-bold">2</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-white border rounded p-6">
        <h2 className="text-xl font-semibold mb-4">
          Submission Status
        </h2>
        <p className="text-gray-600">
          As a member, you can upload manuscripts, monitor review progress,
          and track publishing status directly from this dashboard.
        </p>
      </section>

    </div>
  );
}
