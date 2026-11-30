import { protectedFetch } from "../core/server"

export const getOwnerProperty = (ownerEmail, { page = 1, limit = 10 } = {}) => {
    const params = new URLSearchParams({
        ownerEmail: String(ownerEmail ?? ""),
        page: String(page),
        limit: String(limit),
    });
    return protectedFetch(`/dashboard/owner?${params.toString()}`);
}