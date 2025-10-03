// components/WelcomeSection.tsx
import React from 'react';

// const recentItems = [
//   {
//     id: '1',
//     name: 'POÄNG Armchair',
//     price: 199.99,
//     image: 'http://localhost:3032/images/armchair.jpeg',
//     category: 'Armchairs'
//   },
//   {
//     id: '2',
//     name: 'BILLY Bookcase',
//     price: 49.99,
//     image: 'http://localhost:3032/images/bookcase.jpeg',
//     category: 'Storage'
//   },
//   {
//     id: '3',
//     name: 'MALM Bed frame',
//     price: 299.99,
//     image: 'http://localhost:3032/images/bed.jpeg',
//     category: 'Beds'
//   }
// ];

export const WelcomeSection: React.FC = () => (
  <div className="hidden md:flex md:w-1/2 bg-nextBlackBackground text-white flex-col justify-between relative">
    {/* Back button */}
    <div className="absolute top-4 left-4 flex items-center">
      <a href="https://zero.westondemos.co.uk/" className="text-white hover:text-gray-300 mr-4">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </a>
    </div>

    {/* Welcome text - added mt-[30vh] to move it down */}
    <div className="p-12 left-40 mt-[30vh]">
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9PFq6aypx3yt3Su0_Aeep4qBXi3SRYZIkEg&s"></img>

    </div>


  </div>
);