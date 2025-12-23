// app/search/page.tsx
import { searchPerson } from '@/lib/tmdb';
import Link from 'next/link';

export default async function SearchPage({
  searchParams,
}: {
  readonly searchParams: Promise<{ readonly q?: string }>;
}) {
  const { q } = await searchParams;
  if (!q) return null;

  const results = await searchPerson(q);

  console.log('Search results:', results);

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h2 className="mb-4 text-xl">Results for “{q}”</h2>

      <ul className="space-y-2">
        {results.results.map((p: any) => (
          <li key={p.id}>
            <Link href={`/actor/${p.id}`} className="underline">
              {p.name} ({p.known_for_department})
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
