"use client";

import Link from "next/link";
import LocalClock from "../LocalClock";
import { useEffect, useState } from "react";
import DishImage from "../../features/swipe/components/DishImage";

type Order = {
  orderId: string;
  dishId: number;
  dishName: string;
  quantity: number;
  restaurant: string;
  total: number;
  status: "Placed" | "Preparing" | "On the way" | "Delivered" | "Cancelled";
  createdAt: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/orders", { cache: "no-store", signal: controller.signal }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load your orders.");
      setOrders(data.orders as Order[]);
    }).catch((cause: unknown) => {
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Could not load your orders.");
    }).finally(() => { if (!controller.signal.aborted) setLoaded(true); });
    return () => controller.abort();
  }, []);

  const activeOrders = orders.filter((order) => !["Delivered", "Cancelled"].includes(order.status));
  const previousOrders = orders.filter((order) => ["Delivered", "Cancelled"].includes(order.status));
  function orderCard(order: Order) {
    return <article key={order.orderId} className="rounded-xl border border-gray-100 p-3 shadow-sm">
      <div className="relative mb-3 h-32 overflow-hidden rounded-lg bg-orange-50"><DishImage dishId={order.dishId} alt={order.dishName} /></div>
      <div className="flex items-start justify-between gap-3"><div><h3 className="text-sm font-semibold">{order.restaurant}</h3><p className="mt-1 text-sm">{order.dishName} × {order.quantity}</p><p className="mt-1 text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</p></div><p className="text-sm font-semibold">₹{order.total}</p></div>
      <p className="mt-3 text-xs font-medium text-purple-800">{order.status}</p>
      <Link href={`/track-order?orderId=${encodeURIComponent(order.orderId)}`} className="mt-3 inline-flex text-xs font-semibold text-orange-600">Track order →</Link>
    </article>;
  }

  return (
    <main className="min-h-screen bg-white px-5 pb-10 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-5 items-center text-[11px]"><LocalClock /></div>
        <Link href="/profile" aria-label="Go back" className="mt-2 block text-2xl leading-none">&larr;</Link>
        <p className="ml-6 mt-3 text-sm text-gray-500">Orders</p>
        {error && <p role="alert" className="mt-4 text-sm text-rose-700">{error}</p>}
        {!loaded ? <p className="mt-6 text-sm text-gray-500" role="status">Loading your orders…</p> : !orders.length ? (
          <section className="mt-6 rounded-xl bg-orange-50 p-5 text-center"><h1 className="text-sm font-semibold">No orders yet</h1><p className="mt-2 text-xs text-gray-600">Your confirmed orders will appear here.</p><Link href="/home" className="mt-4 inline-flex rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white">Discover dishes</Link></section>
        ) : <>
          <section className="mt-6"><h1 className="mb-3 text-sm font-semibold">Active Orders</h1>{activeOrders.length ? <div className="space-y-3">{activeOrders.map(orderCard)}</div> : <p className="text-xs text-gray-500">No active orders.</p>}</section>
          <section className="mt-8"><h2 className="mb-3 text-sm font-semibold">Previous Orders</h2>{previousOrders.length ? <div className="space-y-3">{previousOrders.map(orderCard)}</div> : <p className="text-xs text-gray-500">No previous orders yet.</p>}</section>
        </>}
      </div>
    </main>
  );
}
