"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function PlaceOrderButton({
  dishId,
  offerId,
  quantity,
  paymentMethod,
  deliveryAddressId,
  label,
}: {
  dishId: number;
  offerId: string;
  quantity: number;
  paymentMethod: "upi" | "cod";
  deliveryAddressId: string;
  label: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const idempotencyKey = useRef<string | null>(null);

  async function placeOrder() {
    if (busy) return;
    setBusy(true);
    setError("");
    idempotencyKey.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dishId, offerId, quantity, paymentMethod, deliveryAddressId, idempotencyKey: idempotencyKey.current }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not place your demo order.");
      router.push(`/order-confirmation?orderId=${encodeURIComponent(result.orderId)}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not place your demo order.");
      idempotencyKey.current = null;
    } finally {
      setBusy(false);
    }
  }

  return <>
    {error && <p className="mt-3 text-sm text-rose-700" role="alert">{error}</p>}
    <button type="button" onClick={() => void placeOrder()} disabled={busy || !deliveryAddressId} className="mt-7 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-50">
      {busy ? "Saving order…" : label}
    </button>
  </>;
}
