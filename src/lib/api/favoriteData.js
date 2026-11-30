import { protectedFetch } from "../core/server"

export const getFavoriteData = (tenantId, { page = 1, limit = 10 } = {}) => {
    const params = new URLSearchParams({
        tenantId: String(tenantId ?? ""),
        page: String(page),
        limit: String(limit),
    });
    return protectedFetch(`/favouriteproperty?${params.toString()}`);
}