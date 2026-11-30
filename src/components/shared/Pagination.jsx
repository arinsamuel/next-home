"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LIST_LIMITS } from "@/lib/api/listResponse";

export default function Pagination({
  page = 1,
  limit = 10,
  totalItems = 0,
  itemLabel,
  pageParam = "page",
  limitParam = "limit",
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();
  const safeLimit = LIST_LIMITS.includes(Number(limit)) ? Number(limit) : 10;
  const safeTotalItems = Math.max(0, Number(totalItems) || 0);
  const totalPages = Math.max(1, Math.ceil(safeTotalItems / safeLimit));
  const rawPage = searchParams.get(pageParam);
  const rawLimit = searchParams.get(limitParam);
  const invalidLimit = rawLimit !== null && !LIST_LIMITS.includes(Number(rawLimit));
  const safePage = invalidLimit
    ? 1
    : Math.min(Math.max(1, Number(page) || 1), totalPages);

  useEffect(() => {
    if (safeTotalItems === 0) return;

    const params = new URLSearchParams(queryString);
    const pageNeedsClamp = rawPage !== null && Number(rawPage) !== safePage;

    if (pageNeedsClamp || invalidLimit) {
      params.set(pageParam, String(safePage));
      params.set(limitParam, String(safeLimit));
      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [
    invalidLimit,
    limitParam,
    pageParam,
    pathname,
    queryString,
    rawPage,
    router,
    safeLimit,
    safePage,
    safeTotalItems,
  ]);

  if (safeTotalItems === 0) return null;

  const firstItem = (safePage - 1) * safeLimit + 1;
  const lastItem = Math.min(safePage * safeLimit, safeTotalItems);

  const visiblePages = [...new Set([
    1,
    safePage - 1,
    safePage,
    safePage + 1,
    totalPages,
  ])]
    .filter((pageNumber) => pageNumber >= 1 && pageNumber <= totalPages)
    .sort((left, right) => left - right);

  const pageItems = [];
  visiblePages.forEach((pageNumber, index) => {
    if (index > 0) {
      const gap = pageNumber - visiblePages[index - 1];
      if (gap === 2) {
        pageItems.push({ type: "page", page: pageNumber - 1 });
      } else if (gap > 2) {
        pageItems.push({ type: "ellipsis", key: `ellipsis-${pageNumber}` });
      }
    }
    pageItems.push({ type: "page", page: pageNumber });
  });

  const updateQuery = (nextPage, nextLimit = safeLimit) => {
    const params = new URLSearchParams(queryString);
    params.set(pageParam, String(nextPage));
    params.set(limitParam, String(nextLimit));
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <nav
      className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
      aria-label={`${itemLabel} pagination`}
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500">
          Showing {firstItem}–{lastItem} of {safeTotalItems} {itemLabel}
        </p>
        <label className="flex shrink-0 items-center gap-2 text-xs font-semibold text-slate-600">
          <span>Show:</span>
          <select
            value={safeLimit}
            onChange={(event) => updateQuery(1, Number(event.target.value))}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-950"
            aria-label="Items per page"
          >
            {LIST_LIMITS.map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize} / page
              </option>
            ))}
          </select>
        </label>
      </div>

      {totalPages > 1 && (
        <div className="flex min-w-0 flex-wrap items-center justify-center gap-1 sm:justify-end">
          <button
            type="button"
            onClick={() => updateQuery(safePage - 1)}
            disabled={safePage <= 1}
            className="rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <div className="flex min-w-0 flex-wrap items-center justify-center gap-1">
            {pageItems.map((item) => item.type === "ellipsis" ? (
              <span
                key={item.key}
                className="px-1.5 py-2 text-xs font-semibold text-slate-400"
                aria-hidden="true"
              >
                …
              </span>
            ) : (
              <button
                key={item.page}
                type="button"
                onClick={() => updateQuery(item.page)}
                aria-current={item.page === safePage ? "page" : undefined}
                aria-label={`Go to page ${item.page}`}
                className={`min-w-9 rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                  item.page === safePage
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.page}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => updateQuery(safePage + 1)}
            disabled={safePage >= totalPages}
            className="rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </nav>
  );
}
