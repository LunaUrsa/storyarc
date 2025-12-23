import { getCreditDate } from '@/lib/dates';
import { getPersonCredits } from '@/lib/tmdb';

type CreditsResponse = Awaited<ReturnType<typeof getPersonCredits>>;
type CastMember = CreditsResponse['cast'][number];

export default async function ActorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const credits = await getPersonCredits(Number(id));

  const sortedCast = credits.cast
    .map((c) => ({
      ...c,
      displayDate: getCreditDate(c),
    }))
    .filter(
      (c): c is typeof c & { displayDate: Date } => c.displayDate !== null,
    )
    .sort((a, b) => b.displayDate.getTime() - a.displayDate.getTime());

  return (
    <main className="flex h-screen w-screen flex-col overflow-hidden bg-slate-950 text-slate-50">
      <header className="flex-shrink-0 p-8">
        <h1 className="text-4xl font-black tracking-tight underline decoration-blue-500">
          Timeline
        </h1>
      </header>

      <div className="scrollbar-hide flex flex-1 snap-x items-center gap-8 overflow-x-auto overflow-y-hidden px-8 pb-12">
        {sortedCast.map((c, index) => {
          const isMovie = 'title' in c;
          const title = isMovie ? c.title : (c as any).name;
          const year = c.displayDate.getFullYear();
          const poster = c.poster_path
            ? `https://image.tmdb.org/t/p/w500${c.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster';

          return (
            <div
              // INNOVATION: Use credit_id (unique string) instead of just id.
              // If that's missing for some reason, the index + id is the ultimate fallback.
              key={c.credit_id || `${c.id}-${index}`}
              className="w-[300px] flex-shrink-0 snap-center transition-transform hover:scale-105"
            >
              <div className="relative mb-4">
                <div className="absolute -top-4 -left-4 z-10 rounded-full bg-blue-600 px-3 py-1 font-mono font-bold shadow-lg">
                  {year}
                </div>

                <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl border-4 border-slate-800 bg-slate-900 shadow-2xl">
                  <img
                    src={poster}
                    alt={title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="px-2">
                <h3 className="truncate text-xl font-bold">{title}</h3>
                <p className="mb-1 text-xs font-medium tracking-widest text-blue-400 uppercase">
                  {isMovie ? 'Feature Film' : 'TV Series'}
                </p>
                <p className="truncate text-slate-400 italic">
                  as {c.character || 'himself'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
