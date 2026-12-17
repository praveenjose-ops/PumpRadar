"use client";

import { logoutAction } from "@/app/auth-actions";
import { useEffect, useState } from "react";

const KEY = "pumpradar-library";

export function KeepLibrary() {
  useEffect(() => {
    fetch("/api/library")
      .then((response) => (response.ok ? response.json() : null))
      .then((pack) => {
        if (pack) localStorage.setItem(KEY, JSON.stringify(pack));
      })
      .catch(() => undefined);
    const host = window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);
  return null;
}

export function PhoneCopy() {
  const [savedAt, setSavedAt] = useState<string | null>(null);
  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    try {
      const pack = JSON.parse(raw) as { savedAt?: string };
      setSavedAt(pack.savedAt ?? null);
    } catch {
      setSavedAt(null);
    }
  }, []);
  if (!savedAt) return <p className="mt-3 text-sm text-slate-600">The library copy saves on this phone after the first visit.</p>;
  return <p className="mt-3 text-sm text-slate-600">A copy of the shelves you can open is saved on this phone.</p>;
}

export function SignOutButton() {
  return (
    <form
      action={logoutAction}
      onSubmit={() => {
        localStorage.removeItem(KEY);
        if ("caches" in window) caches.keys().then((keys) => keys.forEach((key) => caches.delete(key)));
      }}
    >
      <button className="mt-4 w-full rounded-md bg-slate-900 px-4 py-3 text-sm font-medium text-white" type="submit">Sign out</button>
    </form>
  );
}
