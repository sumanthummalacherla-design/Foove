import Image from "next/image";

const imageBase = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL ?? "").trim().replace(/\/+$/, "");
const pngDishIds = new Set([25, 26, 27, 28, 29, 30, 31, 32]);

export function getDishImageUrl(dishId: number) {
  const extension = pngDishIds.has(dishId) ? "png" : "jpg";
  return `${imageBase}/dishes/${String(dishId).padStart(2, "0")}.${extension}`;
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