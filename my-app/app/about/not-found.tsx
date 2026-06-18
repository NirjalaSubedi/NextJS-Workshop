import React from 'react';
import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="p-10 text-center flex flex-col items-center justify-center gap-4">
      <h2 className="text-3xl font-bold text-red-700">404 - Page Not Found</h2>
        <Link 
        href="/about" >
        Go Back about
      </Link>
    </div>
  );
}