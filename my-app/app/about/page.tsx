import React from 'react';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function AboutPage() {
  await delay(1500);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-red-500">This is about page</h1>
    </div>
  );
}