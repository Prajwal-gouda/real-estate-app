import React from 'react'

export default function About(){
  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold">About Us</h1>
      <p className="text-gray-700">We connect people with homes they love. Our team focuses on curated listings, friendly service, and local expertise.</p>
      <h2 className="text-xl font-semibold">Our Mission</h2>
      <p className="text-gray-700">To make property search simple, transparent, and delightful.</p>
      <h2 className="text-xl font-semibold">Team</h2>
      <ul className="list-disc pl-5 text-gray-700">
        <li>Prajwal Gouda — CEO</li>
        <li>Prasad C S — Lead Agent</li>
        <li>Prasad C S — Marketing</li>
      </ul>
      <h2 className="text-xl font-semibold">Location</h2>
      <p className="text-gray-700">Moodabidre, 574225</p>
    </div>
  )
}
