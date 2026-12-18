"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";

export default function ProfileAccount() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  return <>
    <section className="mt-5 flex flex-col items-center">
      <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-orange-100 text-3xl font-semibold text-purple-800" aria-hidden="true">
        {user?.name?.trim().charAt(0).toUpperCase() || "F"}
      </div>
      <h1 className="mt-2 text-sm font-medium">{user?.name || "Foove member"}</h1>
      <p className="text-[11px] text-gray-500">{user?.email || ""}</p>
    </section>
    <button
      type="button"
      onClick={async () => {
        await authClient.signOut();
        router.replace("/login");
        router.refresh();
      }}
      className="mx-auto mt-5 flex h-11 w-[92%] items-center justify-center rounded-xl border border-[#FF6333] bg-white text-sm font-medium text-[#FF6333] shadow-sm"
    >
      Sign out
    </button>
  </>;
}
