import type { Dish } from "../data/Dishes";
import Image from "next/image";
import Link from "next/link";
import { getRestaurantSlug } from "../data/restaurantCatalog";
import { useRef, useState } from "react";

type DishCardProps = {
  dish: Dish;
  onSelect: () => void;
  onSwipe: (direction: "left" | "right") => void;
  isPreferred: boolean;
  onTogglePreferred: () => void;
};

export default function DishCard({ dish, onSelect, onSwipe, isPreferred, onTogglePreferred }: DishCardProps) {
  const startPoint = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <article
      className="relative h-[520px] w-[353px] cursor-grab touch-pan-y overflow-hidden rounded-2xl bg-gray-100 shadow-md active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
      role="link"
      tabIndex={0}
      aria-label={`View ${dish.name} details`}
      style={{
        transform: `translateX(${dragOffset}px) rotate(${dragOffset / 24}deg)`,
        transition: isDragging ? "none" : "transform 180ms ease-out",
      }}
      onPointerDown={(event) => {
        if (!event.isPrimary || (event.target instanceof Element && event.target.closest("button, a"))) return;
        startPoint.current = { x: event.clientX, y: event.clientY };
        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!startPoint.current) return;
        const deltaX = event.clientX - startPoint.current.x;
        const deltaY = event.clientY - startPoint.current.y;
        if (Math.abs(deltaX) > Math.abs(deltaY)) setDragOffset(deltaX);
      }}
      onPointerUp={(event) => {
        if (!startPoint.current) return;
        const deltaX = event.clientX - startPoint.current.x;
        const deltaY = event.clientY - startPoint.current.y;
        const completedSwipe = Math.abs(deltaX) >= 80 && Math.abs(deltaX) > Math.abs(deltaY);
        startPoint.current = null;
        setIsDragging(false);
        setDragOffset(0);
        if (completedSwipe) {
          suppressClick.current = true;
          window.setTimeout(() => { suppressClick.current = false; }, 250);
          onSwipe(deltaX > 0 ? "right" : "left");
        }
      }}
      onPointerCancel={() => {
        startPoint.current = null;
        setIsDragging(false);
        setDragOffset(0);
      }}
      onClick={() => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        onSelect();
      }}
      onKeyDown={(event) => {
        if (event.target instanceof Element && event.target.closest("a, button")) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
    >
  {dragOffset > 35 && (
    <span className="absolute left-4 top-4 z-10 rounded-lg border-2 border-emerald-500 bg-white/90 px-3 py-1 text-xl font-extrabold tracking-wide text-emerald-600">
      LIKE
    </span>
  )}
  {dragOffset < -35 && (
    <span className="absolute right-4 top-4 z-10 rounded-lg border-2 border-rose-500 bg-white/90 px-3 py-1 text-xl font-extrabold tracking-wide text-rose-600">
      NOPE
    </span>
  )}
  {/* Dish image */}
  <div className="relative h-60 overflow-hidden bg-orange-50">
    <Image
      src={`/dishes/${String(dish.id).padStart(2, "0")}.jpg`}
      alt={dish.name}
      fill
      sizes="(max-width: 640px) 100vw, 353px"
      className="object-cover"
    />
    <button
      type="button"
      className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl shadow-md transition-transform hover:scale-110 ${isPreferred ? "text-rose-600" : "text-gray-500"}`}
      aria-label={isPreferred ? `Remove ${dish.name} from saved dishes` : `Save ${dish.name}`}
      aria-pressed={isPreferred}
      onClick={(event) => {
        event.stopPropagation();
        onTogglePreferred();
      }}
    >
      &hearts;
    </button>
  </div>

{/* Dish information */}

  <div className="p-3">

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {dish.name}
          </h2>

          <span className="text-xs font-semibold text-red-600">
            {dish.match}%
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-700">
          ⭐ {dish.rating}
        </p>

        <p className="mt-1 text-base text-gray-500">
          ₹{dish.price} • {dish.deliveryTime}
        </p>

        <Link href={`/restaurant/${getRestaurantSlug(dish.restaurant)}`} onClick={(event) => event.stopPropagation()} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-purple-700 hover:text-orange-600">{dish.restaurant} <span aria-hidden="true">&rarr;</span></Link>
        
        <p className="mt-2 text-sm text-gray-700 font-semibold">
          Description
        </p>
      
        <p className="mt-2 text-sm text-gray-500">
          {dish.description}
        </p>
      
      </div>
    </article>
  );
}
