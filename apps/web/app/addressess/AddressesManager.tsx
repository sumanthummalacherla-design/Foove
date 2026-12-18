"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Address = {
  id: string;
  label: "Home" | "Work" | "Other";
  recipient: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
};

type Draft = Omit<Address, "id" | "isDefault">;
const emptyDraft: Draft = { label: "Home", recipient: "", phone: "", addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "" };

export default function AddressesManager({ returnTo }: { returnTo: string | null }) {
  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadAddresses(signal?: AbortSignal) {
    const response = await fetch("/api/addresses", { cache: "no-store", signal });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load addresses.");
    setAddresses(data.addresses as Address[]);
    if (!data.addresses.length) setShowForm(true);
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadAddresses(controller.signal).catch((cause: unknown) => {
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Could not load addresses.");
    }).finally(() => {
      if (!controller.signal.aborted) setLoaded(true);
    });
    return () => controller.abort();
  }, []);

  function startAdd() {
    setEditingId(null);
    setDraft(emptyDraft);
    setShowForm(true);
    setError("");
  }

  function startEdit(address: Address) {
    const { id: _id, isDefault: _isDefault, ...details } = address;
    setEditingId(address.id);
    setDraft(details);
    setShowForm(true);
    setError("");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/addresses", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, id: editingId }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save address.");
      setAddresses(result.addresses as Address[]);
      setEditingId(null);
      setDraft(emptyDraft);
      setShowForm(false);
      if (!editingId && returnTo) router.push(returnTo);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save address.");
    } finally {
      setBusy(false);
    }
  }

  async function updateAddress(id: string, action: "default" | "delete") {
    setBusy(true);
    setError("");
    try {
      const response = action === "default"
        ? await fetch("/api/addresses", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action }) })
        : await fetch(`/api/addresses?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update address.");
      setAddresses(result.addresses as Address[]);
      if (editingId === id) {
        setEditingId(null);
        setDraft(emptyDraft);
      }
      if (!result.addresses.length) setShowForm(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update address.");
    } finally {
      setBusy(false);
    }
  }

  function field<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      {error && <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700" role="alert">{error}</p>}
      {!loaded ? <p className="mt-5 text-sm text-gray-500" role="status">Loading saved addresses…</p> : addresses.length ? (
        <ul className="mt-4 space-y-3">
          {addresses.map((address) => (
            <li key={address.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold">{address.label}</h2>
                    {address.isDefault && <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-700">Default</span>}
                  </div>
                  <p className="mt-2 text-sm">{address.recipient} · {address.phone}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-600">{address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ""}<br />{address.city}, {address.state} {address.postalCode}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-gray-100 pt-3">
                {!address.isDefault && <button type="button" disabled={busy} onClick={() => void updateAddress(address.id, "default")} className="rounded-lg px-2 py-1 text-xs font-medium text-purple-800 disabled:opacity-50">Set as default</button>}
                <button type="button" disabled={busy} onClick={() => startEdit(address)} className="rounded-lg px-2 py-1 text-xs font-medium text-gray-700 disabled:opacity-50">Edit</button>
                <button type="button" disabled={busy} onClick={() => void updateAddress(address.id, "delete")} className="rounded-lg px-2 py-1 text-xs font-medium text-rose-700 disabled:opacity-50">Remove</button>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="mt-4 rounded-xl bg-orange-50 p-4 text-sm text-gray-600">No saved addresses yet. Add one for a quicker checkout.</p>}

      <button type="button" onClick={startAdd} className="mt-5 flex h-11 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md">
        + Add New Address
      </button>

      {showForm && (
        <form onSubmit={save} className="mt-4 space-y-3 rounded-xl border border-gray-200 bg-white p-4" aria-label={editingId ? "Edit address" : "Add address"}>
          <h2 className="text-sm font-semibold">{editingId ? "Edit address" : "New delivery address"}</h2>
          <label className="block text-xs font-medium">Save as<select value={draft.label} onChange={(e) => field("label", e.target.value as Draft["label"])} className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"><option>Home</option><option>Work</option><option>Other</option></select></label>
          <label className="block text-xs font-medium">Recipient name<input required maxLength={80} autoComplete="name" value={draft.recipient} onChange={(e) => field("recipient", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
          <label className="block text-xs font-medium">Phone number<input required type="tel" maxLength={16} autoComplete="tel" value={draft.phone} onChange={(e) => field("phone", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
          <label className="block text-xs font-medium">House / building / street<input required maxLength={160} autoComplete="address-line1" value={draft.addressLine1} onChange={(e) => field("addressLine1", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
          <label className="block text-xs font-medium">Area / landmark (optional)<input maxLength={160} autoComplete="address-line2" value={draft.addressLine2} onChange={(e) => field("addressLine2", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-medium">City<input required maxLength={80} autoComplete="address-level2" value={draft.city} onChange={(e) => field("city", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
            <label className="block text-xs font-medium">State<input required maxLength={80} autoComplete="address-level1" value={draft.state} onChange={(e) => field("state", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
          </div>
          <label className="block text-xs font-medium">PIN code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code" value={draft.postalCode} onChange={(e) => field("postalCode", e.target.value.replace(/\D/g, "").slice(0, 6))} className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" /></label>
          <div className="flex gap-3 pt-1">
            <button disabled={busy} className="flex-1 rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{busy ? "Saving…" : "Save address"}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); setDraft(emptyDraft); }} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm">Cancel</button>
          </div>
        </form>
      )}
    </>
  );
}
