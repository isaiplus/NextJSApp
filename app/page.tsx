export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-blue-50 to-white">
      <main className="flex flex-col items-center gap-8 max-w-4xl">
        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to Next.js!
        </h1>
        
        <p className="text-xl text-gray-600 text-center">
          Get started by editing{" "}
          <code className="bg-gray-100 px-2 py-1 rounded font-mono text-sm">
            app/page.tsx
          </code>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-8">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-600">
              Docs →
            </h2>
            <p className="text-gray-600">
              Find in-depth information about Next.js features and API.
            </p>
          </a>

          <a
            href="https://nextjs.org/learn"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-600">
              Learn →
            </h2>
            <p className="text-gray-600">
              Learn about Next.js in an interactive course with quizzes!
            </p>
          </a>

          <a
            href="https://vercel.com/templates?framework=next.js"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-600">
              Templates →
            </h2>
            <p className="text-gray-600">
              Explore starter templates for Next.js.
            </p>
          </a>

          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-600">
              Deploy →
            </h2>
            <p className="text-gray-600">
              Instantly deploy your Next.js site to a shareable URL with Vercel.
            </p>
          </a>
        </div>
      </main>
    </div>
  );
}
