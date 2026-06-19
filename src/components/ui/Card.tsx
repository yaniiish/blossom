import Image from "next/image";

/**
 * Tuile image cliquable (menus, galerie). Radius 16px, ombre, hover scale 1.02.
 * Clic = ouverture en lightbox (DESIGN.md §4). Rendue comme <button> a11y.
 */
export function Card({
  src,
  alt,
  onClick,
  sizes = "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw",
  aspect = "aspect-[4/3]",
  className = "",
}: {
  src: string;
  alt: string;
  onClick?: () => void;
  sizes?: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Agrandir : ${alt}`}
      className={`group block w-full overflow-hidden rounded-card bg-off-white shadow-card transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 ${className}`}
    >
      <div className={`relative w-full ${aspect}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.04]"
        />
      </div>
    </button>
  );
}
