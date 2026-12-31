import Image from "next/image";

const pizzas = [
  { src: "/events/frankies-1.jpg", alt: "Thin crust pizza with peppers and olives" },
  { src: "/events/frankies-2.jpg", alt: "Pizza on a metal tray" },
  { src: "/events/frankies-3.jpg", alt: "Chicago style deep dish pizza" },
];

/** Venue photos: the storefront with three pizzas underneath. */
export default function FrankiesPhotos() {
  return (
    <div className="mx-auto w-full max-w-72">
      <Image src="/events/frankies-0.jpg" alt="Frankie's Chicago Style Bar and Restaurant storefront" width={597} height={335} className="h-auto w-full rounded-2xl" />
      <div className="mt-2 grid grid-cols-3 gap-2">
        {pizzas.map((p) => (
          <Image key={p.src} src={p.src} alt={p.alt} width={300} height={300} className="aspect-square w-full rounded-xl object-cover" />
        ))}
      </div>
    </div>
  );
}
