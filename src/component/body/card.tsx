import { type CardProps } from "../App";
import { type Game } from "../App";

// ─── Reusable section header ───────────────────────────────────────────────

// ─── Square game card ──────────────────────────────────────────────────────
function GameCard({ item, badge }: { item: Game; badge?: React.ReactNode }) {
  const savings = Math.floor(item.savings);

  return (
    <div className="group relative flex-shrink-0 w-44 flex flex-col rounded-xl overflow-hidden border border-slate-700/60 bg-slate-900 hover:border-slate-500 hover:bg-slate-800 transition-all duration-200 cursor-pointer">
      {/* Thumbnail — square */}
      <div className="relative w-full aspect-square overflow-hidden">
        <img
          src={item.thumb}
          alt={item.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
        {/* Savings badge */}
        {savings > 0 && (
          <span className="absolute top-2 left-2 text-xs font-bold text-emerald-400 bg-slate-900/90 border border-emerald-400/30 px-2 py-0.5 rounded-md">
            -{savings}%
          </span>
        )}
        {/* Custom badge (e.g. NEW) */}
        {badge && <span className="absolute top-2 right-2">{badge}</span>}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2 p-3 flex-1">
        <h3 className="text-white text-xs font-semibold leading-snug line-clamp-2 group-hover:text-blue-300 transition-colors">
          {item.title}
        </h3>
        <div className="mt-auto flex items-end justify-between gap-1">
          {savings > 0 ? (
            <div className="flex flex-col">
              <span className="text-slate-500 text-xs line-through leading-none">
                ${item.normalPrice}
              </span>
              <span className="text-white font-bold text-sm">
                {Number(item.salePrice) === 0 ? "FREE" : `$${item.salePrice}`}
              </span>
            </div>
          ) : (
            <span className="text-white font-bold text-sm">
              {Number(item.salePrice) === 0 ? "FREE" : `$${item.salePrice}`}
            </span>
          )}
          {item.steamRatingPercent && Number(item.steamRatingPercent) > 0 && (
            <span
              className={`text-xs font-medium ${
                Number(item.steamRatingPercent) >= 80
                  ? "text-emerald-400"
                  : Number(item.steamRatingPercent) >= 60
                    ? "text-yellow-400"
                    : "text-slate-500"
              }`}
            >
              {item.steamRatingPercent}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Horizontal scroll row ─────────────────────────────────────────────────
function HorizontalRow({
  items,
  badge,
}: {
  items: Game[];
  badge?: (item: Game) => React.ReactNode;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-slate-600">
      {items.map((item) => (
        <GameCard key={item.dealID} item={item} badge={badge?.(item)} />
      ))}
    </div>
  );
}

// ─── List row (same as SearchView) ────────────────────────────────────────
function ListRow({ item }: { item: Game }) {
  const savings = Math.floor(item.savings);
  const rating = Number(item.steamRatingPercent);

  const ratingColor =
    rating >= 85
      ? "text-emerald-400"
      : rating >= 70
        ? "text-yellow-400"
        : rating >= 50
          ? "text-orange-400"
          : "text-red-400";

  const ratingBg =
    rating >= 85
      ? "bg-emerald-400/10 border-emerald-400/20"
      : rating >= 70
        ? "bg-yellow-400/10 border-yellow-400/20"
        : rating >= 50
          ? "bg-orange-400/10 border-orange-400/20"
          : "bg-red-400/10 border-red-400/20";

  return (
    <div className="group relative flex items-center rounded-xl overflow-hidden border border-slate-700/60 bg-slate-900 hover:border-slate-500/80 hover:bg-slate-800/80 transition-all duration-200 cursor-pointer">
      {/* Accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      {/* Thumbnail */}
      <div className="relative flex-shrink-0 w-40 h-28 overflow-hidden">
        <img
          src={item.thumb}
          alt={item.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/60" />
      </div>

      {/* Content */}
      <div className="flex flex-1 items-center justify-between px-5 py-4 gap-4">
        <div className="flex flex-col gap-2 min-w-0">
          <h2 className="text-white font-semibold text-base leading-snug truncate group-hover:text-blue-300 transition-colors duration-200">
            {item.title}
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            {item.steamRatingText && (
              <span
                className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${ratingBg} ${ratingColor}`}
              >
                {item.steamRatingText}
              </span>
            )}
            {item.steamRatingPercent && (
              <span className="text-slate-500 text-xs">
                {item.steamRatingPercent}% positive
              </span>
            )}
          </div>
          {item.dealRating && (
            <div className="flex items-center gap-1.5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill={
                      star <= Math.round(Number(item.dealRating) / 2)
                        ? "#60a5fa"
                        : "#334155"
                    }
                  >
                    <polygon points="5,1 6.5,3.5 9.5,4 7.5,6 8,9 5,7.5 2,9 2.5,6 0.5,4 3.5,3.5" />
                  </svg>
                ))}
              </div>
              <span className="text-slate-500 text-xs">
                Deal rating {item.dealRating}/10
              </span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex-shrink-0 flex flex-col items-end gap-2">
          {savings > 0 && (
            <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-0.5 rounded-md">
              -{savings}%
            </span>
          )}
          <div className="flex flex-col items-end">
            {savings > 0 && (
              <span className="text-slate-500 text-xs line-through">
                ${item.normalPrice}
              </span>
            )}
            <span
              className={`text-lg font-bold ${Number(item.salePrice) === 0 ? "text-emerald-400" : "text-white"}`}
            >
              {Number(item.salePrice) === 0 ? "FREE" : `$${item.salePrice}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Card component ───────────────────────────────────────────────────
function Card({ apiData }: CardProps) {
  if (!apiData || apiData.length === 0) return null;

  // Slice sections
  const recommended = apiData.slice(0, 6);
  const onSale = [...apiData]
    .filter((g) => g.savings > 0)
    .sort((a, b) => b.savings - a.savings)
    .slice(0, 12);
  const newReleases = apiData.slice(apiData.length - 6);
  const allGames = apiData.slice(0, 12);

  const NewBadge = () => (
    <span className="text-xs font-bold text-blue-300 bg-slate-900/90 border border-blue-400/30 px-1.5 py-0.5 rounded-md">
      NEW
    </span>
  );

  return (
    <div className="w-full max-w-5xl px-4 flex flex-col gap-10">
      {/* ── Recommended ─────────────────────────────────── */}
      <section className="bg-yellow-200">
        <HorizontalRow items={recommended} />
      </section>

      {/* ── On Sale ──────────────────────────────────────── */}
      <section className="bg-slate-700">
        <HorizontalRow items={onSale} />
      </section>

      {/* ── New Releases ─────────────────────────────────── */}
      <section>

        <HorizontalRow items={newReleases} badge={() => <NewBadge />} />
      </section>

      {/* ── Divider ──────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-slate-700" />
        <span className="text-slate-500 text-xs uppercase tracking-widest">
          All Deals
        </span>
        <div className="flex-1 h-px bg-slate-700" />
      </div>

      {/* ── List view (same as SearchView) ───────────────── */}
      <section className="flex flex-col gap-3 pb-10">
        {allGames.map((item) => (
          <ListRow key={item.dealID} item={item} />
        ))}
      </section>
    </div>
  );
}

export default Card;
