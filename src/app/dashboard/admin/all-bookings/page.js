// All Bookings Component
import { getListData, getListPagination } from "@/lib/api/listResponse";
import Pagination from "@/components/shared/Pagination";

export default function AllBookingsPage({ allBookingData }) {
  // ডাটাবেজের আসল ডাটা (allBookingData) সেট করা হলো, না থাকলে খালি অ্যারে []
  const bookings = getListData(allBookingData);
  const pagination = getListPagination(allBookingData);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="space-y-3 md:hidden">
        {bookings.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-10 text-center text-sm font-medium text-slate-500 shadow-sm">
            No bookings found.
          </div>
        ) : (
          bookings.map((booking) => (
            <article key={booking._id} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="min-w-0">
                <h2 className="break-words text-sm font-bold capitalize text-slate-800">
                  {booking.tenantName || "Tenant"}
                </h2>
                <p className="break-words text-xs text-slate-500">
                  {booking.propertyName || "Property"}
                </p>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                <div className="min-w-0">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Contact</dt>
                  <dd className="break-words text-xs font-semibold text-slate-700">{booking.contactNumber || "N/A"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Paid Amount</dt>
                  <dd className="break-words text-xs font-bold text-slate-900">৳{booking.price ?? 0}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Booking Status</dt>
                  <dd className="mt-1">
                    <span className={`inline-flex rounded border px-2 py-1 text-[10px] font-bold uppercase ${
                      booking.bookingStatus?.toLowerCase() === "accepted" || booking.bookingStatus?.toLowerCase() === "approved"
                        ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                        : booking.bookingStatus?.toLowerCase() === "rejected" || booking.bookingStatus?.toLowerCase() === "cancelled"
                        ? "bg-rose-50 border-rose-100 text-rose-600"
                        : "bg-blue-50 border-blue-100 text-blue-600"
                    }`}>
                      {booking.bookingStatus || "pending"}
                    </span>
                  </dd>
                </div>
              </dl>
            </article>
          ))
        )}
      </div>

      <div className="responsive-scrollbar hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block" role="region" aria-label="All bookings table" tabIndex={0}>
      <table className="w-full min-w-[640px] text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Property</th>
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Tenant Contact</th>
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Paid Amount</th>
            <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {bookings.map((b) => (
            <tr key={b._id} className="hover:bg-slate-50/40">
              {/* image_32ff5b.png অনুযায়ী propertyName দেখাবে */}
              <td className="px-6 py-4 font-bold text-slate-800 capitalize">
                {b.propertyName}
              </td>
              {/* image_32ff5b.png অনুযায়ী contactNumber দেখাবে */}
              <td className="px-6 py-4 text-xs font-semibold text-slate-600">
                {b.contactNumber}
              </td>
              {/* image_32ff5b.png অনুযায়ী price দেখাবে */}
              <td className="px-6 py-4 text-xs font-bold text-slate-900">
                ৳{b.price}
              </td>
              {/* আপনার রিকোয়েস্ট অনুযায়ী bookingStatus ব্যবহার করা হয়েছে */}
              <td className="px-6 py-4">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    b.bookingStatus?.toLowerCase() === "accepted" || b.bookingStatus?.toLowerCase() === "approved"
                      ? "bg-emerald-50 border border-emerald-100 text-emerald-600"
                      : b.bookingStatus?.toLowerCase() === "rejected" || b.bookingStatus?.toLowerCase() === "cancelled"
                      ? "bg-rose-50 border border-rose-100 text-rose-600"
                      : "bg-blue-50 border border-blue-100 text-blue-600"
                  }`}
                >
                  {b.bookingStatus || "pending"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <Pagination
        page={pagination?.currentPage ?? 1}
        limit={pagination?.limit ?? 10}
        totalItems={pagination?.totalItems ?? bookings.length}
        itemLabel="bookings"
        pageParam="bookingsPage"
        limitParam="bookingsLimit"
      />
    </div>
  );
}