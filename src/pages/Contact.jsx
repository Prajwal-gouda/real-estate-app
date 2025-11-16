import React, { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thanks, we received your message! (This is a demo)')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-gray-600 mb-6">Have questions? Send us a message and we'll get back to you.</p>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input name="name" value={form.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} rows="4" required className="mt-1 block w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Send Message</button>
        </div>
      </form>

      <div className="mt-6 text-sm text-gray-600">
        <p>Office: 123 Main St, Anytown</p>
        <p>Email: hello@realestate.example</p>
        <p>Phone: +1 (555) 000-1111</p>
      </div>
    </div>
  )
}
