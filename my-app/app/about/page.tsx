import React from 'react';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function AboutPage() {
  await delay(1500);
      throw new Error("Failed to load about data");

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-teal-300">This is about page</h1>
    </div>
  );
}