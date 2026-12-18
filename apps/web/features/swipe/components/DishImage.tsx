import Image from "next/image";

const imageBase = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL ?? "").trim().replace(/\/+$/, "");

export function getDishImageUrl(dishId: number) {
  return `${imageBase}/dishes/${String(dishId).padStart(2, "0")}.jpg`;
}

export default function DishImage({ dishId, alt, className }: { dishId: number; alt: string; className?: string }) {
  return (
    <Image
      src={getDishImageUrl(dishId)}
      alt={alt}
      fill
      unoptimized
      sizes="(max-width: 640px) 100vw, 420px"
      className={className ?? "object-cover"}
    />
  );
}
