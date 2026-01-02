export default function Home() {
  return (
    <main className="space-y-24">
      {/* Navbar */}
      <section className="flex justify-between items-center px-10 py-6 bg-white border-b sticky top-0">
        <div className="font-bold text-xl">Cognifera</div>

        <div className="space-x-6">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a 
            href="/auth/login"
            className="bg-black text-white px-4 py-2 rounded"
            >
              Login
            </a>
        </div>
      </section>
      {/* Akhir Navbar */}

      {/* Hero Section */}
      <section className="text-center py-32 bg-gray-50">
        <h1 className="text-4xl font-bold mb-4">
          Cognifera Publishing
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Digital manuscript publishing system, upload your work, monitor the process, and publish
        </p>

        <a
          href="/auth/login"
          className="inline-block bg-black text-white px-6 py-3 rounded"
        >
          Start Publishing
        </a>
      </section>
      {/* Akhir Hero Section */}
      
      {/* Services */}
      <section id="services" className="px-10">
        <h2 className="text-3xl font-bold text-center mb-12">
          Ours Services
        </h2>
        
        <div className="grid gap-8 md:grid-cols-3">
          <div className="border p-6 rounded">
            <h3 className="font-semibold mb-2">Book Publishing</h3>
            <p className="text-grey-600">Upload, Review, ISBN, to Publishing
            </p>
          </div>

          <div className="border p-6 rounded">
            <h3 className="font-semibold mb-2">Research Consultant</h3>
            <p className="text-grey-600">
              Quality research assistance
            </p>
          </div>

          <div className="border p-6 rounded">
            <h3 className="font-semibold mb-2">OJS Management</h3>
            <p className="text-grey-600">
              Digital journal system management
            </p>
          </div>
        </div>
      </section>
      {/* Akhir Services */}

      {/* About */}
      <section id="about" className="bg-gray-50 px-10 py-20">
        <h2 className="text-3xl font-bold mb-6">
          About Cognifera
        </h2>

        <p className="text-gray-700 leading-relaxed max-w-3xl">
        Born from the experience of managing OJS and officially established in 2024, PT Cognifera Education Academy is here with a vision to build an integrated digital ecosystem for academics. With official legality from Puspresnas, we combine professional publishing standards with cutting-edge technology. We provide a secure and transparent platform to manage the entire manuscript workflow—from draft to obtaining an ISBN. At Cognifera, we turn research into a lasting literacy footprint.

        </p>
      </section>
      {/* Akhir About */}

      {/* Footer */}
      <section className="text-center py-6 border-t text-sm text-gray-500">
      © 2025 PT Cognifera Education Academy. All Rights Reserved.
      </section>
    </main>
  )
}