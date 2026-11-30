import { protectedFetch } from "../core/server"

export const getBookingUserData = (tenantId, { page = 1, limit = 10 } = {}) => {
    const params = new URLSearchParams({
        tenantId: String(tenantId ?? ""),
        page: String(page),
        limit: String(limit),
    });
    return protectedFetch(`/booking/data?${params.toString()}`);
}

export const getBookingAllData = ({ page, limit } = {}) => {
    const params = new URLSearchParams();
    if (page !== undefined) params.set("page", String(page));
    if (limit !== undefined) params.set("limit", String(limit));
    const query = params.toString();
    return protectedFetch(`/all/booking${query ? `?${query}` : ""}`);
}