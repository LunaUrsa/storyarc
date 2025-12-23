// app/page.tsx

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-4 text-3xl font-bold">StoryArc</h1>

      <form action="/search" className="flex gap-2">
        <input
          name="q"
          placeholder="Search for an actor"
          className="flex-1 border p-2"
        />
        <button className="border px-4">Search</button>
      </form>
    </main>
  );
}
