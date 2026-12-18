"use client";

import Link from "next/link";
import LocalClock from "../LocalClock";
import { use, useEffect, useState } from "react";
import DishImage from "../../features/swipe/components/DishImage";

type TrackedOrder = {
  orderId: string;
  dishId: number;
  dishName: string;
  quantity: number;
  restaurant: string;
  deliveryTime: string;
  status: string;
  deliveryAddress: { recipient: string; phone: string; addressLine1: string; addressLine2: string; city: string; state: string; postalCode: string };
};

const stages = ["Placed", "Confirmed", "Preparing", "Picked up", "On the way", "Delivered"];

export default function TrackOrderPage({ searchParams }: { searchParams: Promise<{ orderId?: string }> }) {
  const { orderId } = use(searchParams);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!orderId) { setError("Choose an order from My Orders to track it."); return; }
    const controller = new AbortController();
    void fetch(`/api/orders?orderId=${encodeURIComponent(orderId)}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not load this order."); setOrder(data.order as TrackedOrder); })
      .catch((cause: unknown) => { if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Could not load this order."); });
    return () => controller.abort();
  }, [orderId]);

  const activeStage = Math.max(0, stages.indexOf(order?.status ?? "Placed"));
  return (
    <main className="min-h-screen bg-white px-5 pb-10 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-5 items-center text-[11px]"><LocalClock /></div>
        <Link href="/orders" aria-label="Back to orders" className="mt-2 block text-2xl leading-none">&larr;</Link>
        <p className="ml-6 mt-3 text-sm text-gray-500">Track Order</p>
        {error && <p role="alert" className="mt-6 text-sm text-rose-700">{error}</p>}
        {!order && !error && <p role="status" className="mt-6 text-sm text-gray-500">Loading order…</p>}
        {order && <>
          <p className="mt-5 text-center text-sm font-medium">Estimated delivery: {order.deliveryTime}</p>
          <section className="mt-7" aria-label="Order progress">
            <ol className="space-y-3">
              {stages.map((stage, index) => <li key={stage} className={`flex items-center gap-3 text-sm ${index <= activeStage ? "text-purple-800" : "text-gray-400"}`}><span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${index <= activeStage ? "bg-purple-100" : "bg-gray-100"}`}>{index < activeStage ? "✓" : index + 1}</span>{stage}{stage === order.status && <span className="ml-auto text-xs font-medium">Current</span>}</li>)}
            </ol>
            <p className="mt-4 text-xs text-gray-500">This is a demo order. Its status changes when the order is updated in Foove.</p>
          </section>
          <div className="mt-5 border-t border-gray-200" />
          <section className="mt-4 text-sm leading-6"><div className="relative mb-3 h-36 overflow-hidden rounded-lg bg-orange-50"><DishImage dishId={order.dishId} alt={order.dishName} /></div><p className="font-semibold">{order.restaurant}</p><p>{order.dishName} × {order.quantity}</p><p className="mt-1 text-xs text-gray-500">Order #{order.orderId.slice(0, 8).toUpperCase()}</p></section>
          <section className="mt-5"><h2 className="text-base font-semibold">Delivery Address</h2><p className="mt-1 text-sm leading-5">{order.deliveryAddress.recipient} · {order.deliveryAddress.phone}<br />{order.deliveryAddress.addressLine1}{order.deliveryAddress.addressLine2 ? `, ${order.deliveryAddress.addressLine2}` : ""}<br />{order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.postalCode}</p></section>
          <Link href={`/order-confirmation?orderId=${encodeURIComponent(order.orderId)}`} className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md">View Order</Link>
        </>}
      </div>
    </main>
  );
}
