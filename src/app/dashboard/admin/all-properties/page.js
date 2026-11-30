"use client"; // Next.js App Router-এ useState ব্যবহারের জন্য এটি নিশ্চিত করুন

import { authHeader } from "@/lib/core/server";
import { useState } from "react";
import { HiChatBubbleLeftEllipsis } from "react-icons/hi2";
import { getListData, getListPagination } from "@/lib/api/listResponse";
import Pagination from "@/components/shared/Pagination";

// All Properties Component (With Challenge Rejection Modal)
export default function AllPropertiesPage({ allproperty }) {
  const [properties, setProperties] = useState(getListData(allproperty));
  const pagination = getListPagination(allproperty);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [loadingId, setLoadingId] = useState(null); // লোডিং স্টেট ট্র্যাকিংয়ের জন্য

  // ব্যাকএন্ডে স্ট্যাটাস আপডেট করার ফাংশন
  const updateStatus = async (id, status, msg = '') => {
    setLoadingId(id); // রিকোয়েস্ট চলাকালীন বাটনটি ডিজেবল করার জন্য
    
    try {
      // আপনার ব্যাকএন্ড API এন্ডপয়েন্ট অনুযায়ী URL পরিবর্তন করুন (যেমন: /api/properties/${id})
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/properties/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...await authHeader()
        },
        body: JSON.stringify({ status, feedback: msg }),
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      // ব্যাকএন্ডে সফলভাবে আপডেট হলে ফ্রন্টএন্ড স্টেট আপডেট হবে
      setProperties(properties.map(p => p._id === id ? { ...p, status, feedback: msg } : p));
      
    } catch (error) {
      console.error("Error updating status:", error);
      alert("স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="w-full max-w-full min-w-0 space-y-6">
      <div className="space-y-3 md:hidden">
        {properties.length === 0 ? (
          <div className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-10 text-center text-sm font-medium text-slate-500 shadow-sm">
            No properties found.
          </div>
        ) : (
          properties.map((property) => (
            <article key={property._id} className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="break-words text-sm font-bold capitalize text-slate-800">
                {property.title}
              </h2>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Price</p>
                  <p className="break-words text-sm font-semibold text-slate-800">৳{property.price}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Status</p>
                  <span className={`inline-flex rounded px-2 py-1 text-[10px] font-bold uppercase ${
                    property.status?.toLowerCase() === 'approved' ? 'bg-emerald-50 text-emerald-600' :
                    property.status?.toLowerCase() === 'rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {property.status || 'Pending'}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                <button
                  disabled={loadingId === property._id}
                  onClick={() => updateStatus(property._id, 'Approved')}
                  className="flex-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-emerald-700 disabled:opacity-50"
                >
                  {loadingId === property._id ? 'Validating...' : 'Approve'}
                </button>
                <button
                  disabled={loadingId === property._id}
                  onClick={() => { setSelectedId(property._id); setIsModalOpen(true); }}
                  className="flex-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-rose-700 disabled:opacity-50"
                >
                  Reject
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="responsive-scrollbar hidden w-full max-w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block" role="region" aria-label="All properties table" tabIndex={0}>
        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Title</th>
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Price</th>
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Status</th>
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {properties.map(p => (
              <tr key={p._id} className="hover:bg-slate-50/40">
                <td className="px-6 py-4 font-bold text-slate-800 capitalize">{p.title}</td>
                <td className="px-6 py-4 text-xs font-semibold">৳{p.price}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    p.status?.toLowerCase() === 'approved' ? 'bg-emerald-50 text-emerald-600' :
                    p.status?.toLowerCase() === 'rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                  }`}>{p.status || 'Pending'}</span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button 
                    disabled={loadingId === p._id}
                    onClick={() => updateStatus(p._id, 'Approved')} 
                    className="bg-emerald-600 cursor-pointer disabled:opacity-50 text-white px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all shadow-sm"
                  >
                    {loadingId === p._id ? 'Validating...' : 'Approve'}
                  </button>
                  <button 
                    disabled={loadingId === p._id}
                    onClick={() => { setSelectedId(p._id); setIsModalOpen(true); }} 
                    className="bg-rose-600 cursor-pointer disabled:opacity-50 text-white px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-rose-700 transition-all shadow-sm"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        page={pagination?.currentPage ?? 1}
        limit={pagination?.limit ?? 10}
        totalItems={pagination?.totalItems ?? properties.length}
        itemLabel="properties"
        pageParam="propertiesPage"
        limitParam="propertiesLimit"
      />

      {/* Rejection Modal Component */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 max-w-sm w-full max-h-[calc(100dvh-2rem)] overflow-y-auto shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-rose-600">
              <HiChatBubbleLeftEllipsis className="w-5 h-5" />
              <h3 className="text-sm font-black uppercase tracking-wider">Rejection Feedback</h3>
            </div>
            <textarea 
              rows="4" value={feedback} onChange={(e) => setFeedback(e.target.value)}
              placeholder="Provide constructive feedback for the owner..."
              className="w-full text-xs font-medium border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-slate-900 bg-slate-50"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 cursor-pointer">Cancel</button>
              <button 
                onClick={() => { updateStatus(selectedId, 'Rejected', feedback); setIsModalOpen(false); setFeedback(''); }} 
                className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl hover:bg-rose-700 cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}