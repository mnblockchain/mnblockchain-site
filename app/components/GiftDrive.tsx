/** Toy & food drive callout for the holiday party. Fun, but readable. */
export default function GiftDrive() {
  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border-2 border-dashed border-[#c8102e]/40 bg-gradient-to-br from-[#fff5f5] via-white to-[#f0faf4] p-6">
      <span aria-hidden className="absolute -right-2 -top-3 rotate-12 text-5xl">🎁</span>
      <p className="inline-flex items-center gap-2 rounded-full bg-[#c8102e] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
        <span aria-hidden>🧸</span> Toy &amp; Food Drive
      </p>
      <h4 className="mt-4 font-heading text-xl font-extrabold text-navy-black">
        Bring a gift, spread some cheer!
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-slate">
        We&rsquo;re collecting for Minnesota families in need this season. Bring an item (or three)
        to the party and help make the holidays brighter for someone close to home.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-white/80 p-4 shadow-sm">
          <p className="text-sm font-bold text-navy-black"><span aria-hidden>🧸 </span>New, unwrapped toys</p>
          <p className="mt-1 text-xs text-slate">Games, books, puzzles, art supplies, stuffed animals</p>
        </div>
        <div className="rounded-xl bg-white/80 p-4 shadow-sm">
          <p className="text-sm font-bold text-navy-black"><span aria-hidden>🥫 </span>Non-perishable food</p>
          <p className="mt-1 text-xs text-slate">Canned goods, pasta, cereal, peanut butter, soup</p>
        </div>
      </div>
      <p className="mt-4 text-xs font-semibold text-[#1f7a4d]">
        <span aria-hidden>✨ </span>Every item counts. Drop it off when you arrive.
      </p>
    </div>
  );
}
