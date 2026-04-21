import { type CardProps } from "../App";

function SearchView({ apiData }: CardProps) {
  if (!apiData || apiData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-3 text-slate-500">
        <p className="text-lg">No results found</p>
        <p className="text-sm text-slate-600">Try a different game title</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl px-4">
      {/* Result count header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-slate-400 text-sm font-medium uppercase tracking-widest">
          {apiData.length} result{apiData.length !== 1 ? "s" : ""} found
        </span>
        <div className="flex-1 h-px bg-slate-700" />
      </div>

      {/* Game list */}
      <div className="flex flex-col gap-3">
        {apiData.map((item) => {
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
            <div
              key={item.dealID}
              className="group relative flex items-center gap-0 rounded-xl overflow-hidden border border-slate-700/60 bg-slate-900 hover:border-slate-500/80 hover:bg-slate-800/80 transition-all duration-200 cursor-pointer"
            >
              {/* Left accent bar */}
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
                {/* Title + rating */}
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
                      </div>
                      <span className="text-slate-500 text-xs">
                        Deal rating {item.dealRating}/10
                      </span>
                    </div>
                  )}
                </div>

                {/* Price section */}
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
                      className={`text-lg font-bold ${
                        Number(item.salePrice) === 0
                          ? "text-emerald-400"
                          : "text-white"
                      }`}
                    >
                      {Number(item.salePrice) === 0
                        ? "FREE"
                        : `$${item.salePrice}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SearchView;
