import { protectedFetch, serverFetch } from "../core/server";

export const getAllProperty = async ({ search = '', type = '', sort = '', page = 1, limit = 10 }) => {
    try {
        const params = new URLSearchParams({ search, type, sort, page: String(page), limit: String(limit) });
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL}/properties?${params.toString()}`,
            { cache: 'no-store' } 
        );
        if (!res.ok) return [];
        return res.json();
    } catch (error) {
        console.error("Fetch error:", error);
        return [];
    }
};

export const AllProperty = async()=>{
    return serverFetch("/properties")
}

export const TotalProperty = async ({ page = 1, limit = 10 } = {}) => {
    return protectedFetch(`/all/property?page=${encodeURIComponent(page)}&limit=${encodeURIComponent(limit)}`);
}