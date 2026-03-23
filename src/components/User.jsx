import { useState } from "react";
import { db } from "../firebase";
import { toast } from 'react-toastify';

function User() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    service: "",
    status: "pending"
  });

  // onChange function
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit and store data in local storage
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.date || !form.time || !form.service) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      await db.addAppointment(form);
      toast.success("✅ Appointment booked successfully!");
      setForm({ name: "", email: "", date: "", time: "", service: "", status: "pending" });
    } catch (err) {
      console.error("Error submitting form:", err);
      toast.error("❌ Error booking appointment");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800">Book Your Appointment</h2>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" required />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" required />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
            <select name="service" value={form.service} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" required>
              <option value="">Select a service</option>
              <option value="General Checkup">General Checkup</option>
              <option value="Consultation">Consultation</option>
              <option value="Dental">Dental</option>
              <option value="Eye Care">Eye Care</option>
              <option value="Surgery">Surgery</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition transform hover:scale-105">
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

export default User;