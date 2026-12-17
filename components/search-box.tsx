"use client";

import { useSearchParams } from "next/navigation";

export function SearchBox() {
  const params = useSearchParams();
  return (
    <form action="/" className="mt-2 flex">
      <label className="sr-only" htmlFor="library-search">Search the library</label>
      <input
        id="library-search"
        name="q"
        defaultValue={params.get("q") ?? ""}
        placeholder="Search presentations, pumps, industries"
        className="min-w-0 flex-1 rounded-l-md border-0 px-3 py-2.5 text-base text-slate-900"
      />
      <button className="rounded-r-md bg-teal-700 px-4 text-sm font-medium text-white" type="submit">Search</button>
    </form>
  );
}
