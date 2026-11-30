"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { getListData, getListPagination } from "@/lib/api/listResponse";
import Pagination from "@/components/shared/Pagination";

// All Users Component
export default function AllUsersPage({ allusers }) {
  const initialUsers = getListData(allusers);
  const [users, setUsers] = useState(initialUsers);
  const pagination = getListPagination(allusers);
  const [loadingId, setLoadingId] = useState(null); // Track which user's role is being updated

  const handleRoleChange = async (id, newRole) => {
    setLoadingId(id); // Start loading state
    const toastId = toast.loading(`Updating role to ${newRole}...`);
    
    try {
      // Send PATCH request to the backend Express server
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/users/${id}/role`, { 
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: newRole }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Update frontend state on successful backend response
        setUsers(currentUsers =>
          currentUsers.map(u => u._id === id ? { ...u, role: newRole } : u)
        );
        toast.success(`Role updated to ${newRole} successfully!`, { id: toastId });
      } else {
        toast.error(data.message || "Failed to update role in database.", { id: toastId });
      }
    } catch (error) {
      console.error("Frontend Error:", error);
      toast.error("Something went wrong! Could not connect to backend.", { id: toastId });
    } finally {
      setLoadingId(null); // End loading state
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Desktop-Only Table Layout (md and above) */}
      <div className="responsive-scrollbar hidden md:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto" role="region" aria-label="All users table" tabIndex={0}>
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Name</th>
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Email</th>
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Current Role</th>
              <th className="font-bold text-xs uppercase text-slate-500 px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {users.map(user => (
              <tr key={user._id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-800 capitalize">{user.name}</td>
                <td className="px-6 py-4 text-xs text-slate-600">{user.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    user.role?.toLowerCase() === 'admin' ? 'bg-purple-50 text-purple-600 border border-purple-100' :
                    user.role?.toLowerCase() === 'owner' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 
                    'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {loadingId === user._id ? 'Updating...' : (user.role || 'tenant')}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <select 
                    value={user.role || "tenant"} 
                    disabled={loadingId === user._id} // Lock the dropdown during the update process
                    onChange={(e) => handleRoleChange(user._id, e.target.value)}
                    className="text-xs font-semibold bg-white border border-slate-200 rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-slate-950 cursor-pointer disabled:opacity-50"
                  >
                    <option value="tenant">Tenant</option>
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile-Only Card Layout (sm and below) */}
      <div className="block md:hidden space-y-4">
        {users.map(user => (
          <div key={user._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-slate-800 capitalize text-sm">{user.name}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{user.email}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                user.role?.toLowerCase() === 'admin' ? 'bg-purple-50 text-purple-600 border border-purple-100' :
                user.role?.toLowerCase() === 'owner' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 
                'bg-slate-100 text-slate-600 border border-slate-200'
              }`}>
                {loadingId === user._id ? 'Updating...' : (user.role || 'tenant')}
              </span>
            </div>
            
            <div className="flex justify-between items-center pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-500 uppercase">Change Role</span>
              <select 
                value={user.role || "tenant"} 
                disabled={loadingId === user._id} // Lock the dropdown during the update process
                onChange={(e) => handleRoleChange(user._id, e.target.value)}
                className="text-xs font-semibold bg-white border border-slate-200 rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-slate-950 cursor-pointer disabled:opacity-50"
              >
                <option value="tenant">Tenant</option>
                <option value="owner">Owner</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      <Pagination
        page={pagination?.currentPage ?? 1}
        limit={pagination?.limit ?? 10}
        totalItems={pagination?.totalItems ?? users.length}
        itemLabel="users"
      />
    </div>
  );
}