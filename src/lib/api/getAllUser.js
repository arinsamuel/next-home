import { protectedFetch } from "../core/server"

export const getAllUsers = ({ page = 1, limit = 10 } = {}) => {
    return protectedFetch(`/allusers?page=${encodeURIComponent(page)}&limit=${encodeURIComponent(limit)}`)
}