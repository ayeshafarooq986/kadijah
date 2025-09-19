// Home page using default export function
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-blue-50 text-center">
      {/* Image - Circle with border */}
      <img
        src="/ansa.jpg"
        alt="Home"
        width={180}
        height={180}
        className="rounded-full border-8 border-blue-500 shadow-2xl mb-6"
      />

      <h1 className="text-5xl font-extrabold text-blue-800">Welcome Home</h1>
      <p className="mt-4 text-lg text-gray-600 max-w-lg leading-relaxed">
        This is the homepage of our Next.js 15 project.  
        The layout is clean, simple, and styled with TailwindCSS.  
        Explore more pages to see different designs and ideas.
      </p>
    </main>
  );
}
