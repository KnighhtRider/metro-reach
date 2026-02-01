export default function Contact() {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12">
          
          <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-600 mb-8">
            Share your requirements and our media planning team will get back to you shortly.
          </p>
  
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <input
                type="text"
                placeholder="Full Name"
                className="border rounded-lg px-4 py-3"
              />
  
              <input
                type="email"
                placeholder="Work Email"
                className="border rounded-lg px-4 py-3"
              />
  
              <input
                type="tel"
                placeholder="Phone Number"
                className="border rounded-lg px-4 py-3"
              />
  
              <input
                type="text"
                placeholder="Company Name"
                className="border rounded-lg px-4 py-3"
              />
  
              <textarea
                rows="4"
                placeholder="Tell us about your advertising requirements"
                className="border rounded-lg px-4 py-3 md:col-span-2"
              />
  
              <button
                type="submit"
                className="md:col-span-2 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }
  