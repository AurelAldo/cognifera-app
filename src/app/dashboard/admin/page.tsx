import { getBooks, deleteBookAction } from "@/src/app/lib/actions";


export default async function AdminDashboard() {
  const books = await getBooks();
  return (
    <div className="min-h-screen bg-gray-50 p-10">
      
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Manage submissions and monitor system activity
        </p>
      </header>

      {/* Stats Cards */}
      <section className="grid gap-6 md:grid-cols-3 mb-10">
        <div className="bg-white border rounded p-6">
          <h2 className="text-sm text-gray-500 mb-2">
            Total Submissions
          </h2>
          <p className="text-2xl font-bold">12</p>
        </div>

        <div className="bg-white border rounded p-6">
          <h2 className="text-sm text-gray-500 mb-2">
            Published Books
          </h2>
          <p className="text-2xl font-bold">7</p>
        </div>

        <div className="bg-white border rounded p-6">
          <h2 className="text-sm text-gray-500 mb-2">
            Pending Review
          </h2>
          <p className="text-2xl font-bold">5</p>
        </div>
      </section>

      {/*  */}
      <section className="bg-white border rounded p-6 mt-10">
        <h2 className="text-xl font-semibold mb-4">
          Submissions List
        </h2>

        <table className="w-full border">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Title</th>
              <th className="text-center p-2">Action</th>
            </tr> 
          </thead>
          <tbody>
            {books.map((book: { id: number; title: string }) => (

              <tr key={book.id} className="border-b">
                <td className="p-2">{book.title}</td>
                <td className="p-2 text-center">
                  <form action={deleteBookAction.bind(null, book.id)}>
                    <button type="submit" className="text-red-600 font-bold">
                      (x)
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Content Section */}
      <section className="bg-white border rounded p-6">
        <h2 className="text-xl font-semibold mb-4">
          Recent Activity
        </h2>
        <p className="text-gray-600">
          This dashboard allows administrators to review submissions,
          approve manuscripts, and manage publishing workflows.
        </p>
      </section>

    </div>
  );
}
