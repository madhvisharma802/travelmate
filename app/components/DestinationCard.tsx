export type Destination = {
  name: string;
  country: string;
  price: string;
  emoji: string;
  color: string;
};

export function DestinationCard({ place }: { place: Destination }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#eae6de] bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`flex h-48 items-center justify-center bg-gradient-to-br ${place.color}`}>
        <span className="text-7xl">{place.emoji}</span>
      </div>
      <div className="p-5">
        <p className="text-xs text-gray-500">{place.country}</p>
        <h3 className="mt-1 text-xl font-bold">{place.name}</h3>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">Est. budget <strong className="text-[#294638]">{place.price}</strong></p>
          <span className="text-[#bd7940]">↗</span>
        </div>
      </div>
    </article>
  );
}
