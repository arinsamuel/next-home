// Transactions Ledger Component
'use client';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getListData, getListPagination, normalizeListParams } from '@/lib/api/listResponse';
import Pagination from '@/components/shared/Pagination';

export default function TransactionsPage() {
  const [txns, setTxns] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loadedQuery, setLoadedQuery] = useState(null);
  const searchParams = useSearchParams();
  const { page, limit } = normalizeListParams(
    searchParams.get('transactionsPage'),
    searchParams.get('transactionsLimit')
  );
  const requestKey = `${page}-${limit}`;
  const loading = loadedQuery !== requestKey;

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/transactions?page=${page}&limit=${limit}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        setTxns(getListData(data));
        setPagination(getListPagination(data));
        setLoadedQuery(requestKey);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        console.error("Error loading transactions:", err);
        setLoadedQuery(requestKey);
      });
    return () => controller.abort();
  }, [page, limit, requestKey]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="space-y-3 md:hidden">
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center text-xs text-slate-400 shadow-sm">
            Loading transactions...
          </div>
        ) : txns.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center text-xs text-slate-400 shadow-sm">
            No transactions found. Complete a payment to see it here!
          </div>
        ) : (
          txns.map((transaction) => (
            <article key={transaction._id || transaction.transactionId} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Transaction ID</p>
                <p className="break-all font-mono text-xs font-bold text-slate-600">{transaction.transactionId || "N/A"}</p>
              </div>
              <div className="mt-3 min-w-0 border-t border-slate-100 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Property</p>
                <p className="break-words text-sm font-bold text-slate-800">{transaction.propertyName || "Property"}</p>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                <div className="min-w-0">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Tenant</dt>
                  <dd className="break-words text-xs font-semibold text-slate-700">{transaction.tenantName || "N/A"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Owner</dt>
                  <dd className="break-words text-xs font-semibold text-slate-700">{transaction.ownerName || "N/A"}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Amount</dt>
                  <dd className="text-sm font-black text-emerald-600">৳{transaction.amount ?? 0}</dd>
                </div>
              </dl>
            </article>
          ))
        )}
      </div>

      <div className="responsive-scrollbar hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block" role="region" aria-label="Transactions table" tabIndex={0}>
      <table className="w-full min-w-[720px] text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Transaction ID</th>
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Property</th>
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Parties (T / O)</th>
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {loading ? (
            <tr>
              <td colSpan="4" className="text-center py-8 text-slate-400 text-xs">
                Loading transactions...
              </td>
            </tr>
          ) : txns.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-8 text-slate-400 text-xs">
                No transactions found. Complete a payment to see it here!
              </td>
            </tr>
          ) : (
            txns.map((t) => (
              <tr key={t._id || t.transactionId}>
                <td className="px-6 py-4 text-xs font-mono font-bold text-slate-600 select-all">
                  {t.transactionId}
                </td>
                <td className="px-6 py-4 font-bold text-slate-800">
                  {t.propertyName}
                </td>
                <td className="px-6 py-4 text-xs text-slate-600">
                  <span className="font-bold text-slate-800">{t.tenantName}</span> → {t.ownerName}
                </td>
                <td className="px-6 py-4 text-sm font-black text-emerald-600">
                  ৳{t.amount}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
      <Pagination
        page={pagination?.currentPage ?? page}
        limit={pagination?.limit ?? limit}
        totalItems={pagination?.totalItems ?? txns.length}
        itemLabel="transactions"
        pageParam="transactionsPage"
        limitParam="transactionsLimit"
      />
    </div>
  );
}