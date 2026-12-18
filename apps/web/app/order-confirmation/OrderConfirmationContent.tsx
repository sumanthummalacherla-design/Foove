"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import DishImage from "../../features/swipe/components/DishImage";

type Order = {
  orderId: string;
  dishId: number;
  dishName: string;
  quantity: number;
  restaurant: string;
  restaurantRating: number;
  deliveryTime: string;
  paymentMethod: "upi" | "cod";
  total: number;
  status: string;
};

export default function OrderConfirmationContent({ searchParams }: { searchParams: Promise<{ orderId?: string }> }) {
  const { orderId } = use(searchParams);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!orderId) { setError("Order not found."); return; }
    const controller = new AbortController();
    void fetch(`/api/orders?orderId=${encodeURIComponent(orderId)}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => { const result = await response.json(); if (!response.ok) throw new Error(result.error || "Could not load order."); setOrder(result.order as Order); })
      .catch((cause: unknown) => { if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Could not load order."); });
    return () => controller.abort();
  }, [orderId]);

  if (error) return <main className="min-h-screen p-8 text-center"><p role="alert">{error}</p><Link href="/orders" className="mt-4 inline-block text-orange-600">View your orders</Link></main>;
  if (!order) return <main className="min-h-screen p-8 text-center text-sm text-gray-500">Loading your order…</main>;
  return (
    <main className="min-h-screen bg-white px-5 py-8 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-500" aria-hidden="true">✓</div>
        <section className="mt-6 text-center"><h1 className="text-xl font-semibold">Demo Order Placed</h1><p className="mt-1 text-sm text-emerald-600">Order {order.orderId.slice(0, 8).toUpperCase()} is saved to your account.</p></section>
        <section className="mt-7 rounded-xl bg-gray-50 p-4 text-sm leading-6">
          <div className="relative mb-3 h-36 overflow-hidden rounded-lg bg-orange-50"><DishImage dishId={order.dishId} alt={order.dishName} /></div>
          <p className="font-semibold">{order.restaurant}</p><p>{order.dishName} × {order.quantity}</p>
          <p>Restaurant rating: ★ {order.restaurantRating.toFixed(1)}</p><p>Estimated delivery: {order.deliveryTime}</p>
          <p>Payment: {order.paymentMethod === "upi" ? "UPI (demo)" : "Cash on delivery"}</p><p>Status: {order.status}</p>
          <p className="mt-3 border-t border-gray-200 pt-2 font-semibold">Total: ₹{order.total}</p>
        </section>
        <Link href="/orders" className="mt-4 flex h-12 w-full items-center justify-center rounded-xl border border-orange-500 text-sm font-semibold text-orange-600">View My Orders</Link>
        <Link href="/home" className="mt-3 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md">Back to Home</Link>
      </div>
    </main>
  );
}
