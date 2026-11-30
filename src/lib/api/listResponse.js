export const LIST_LIMITS = [10, 20, 50];

export const getListData = (response) => {
    if (Array.isArray(response?.data)) return response.data;
    return Array.isArray(response) ? response : [];
};

export const getListPagination = (response) => response?.pagination ?? null;

export const normalizeListParams = (pageValue, limitValue) => {
    const requestedPage = Number(pageValue);
    const requestedLimit = Number(limitValue);

    return {
        page: Number.isInteger(requestedPage) && requestedPage > 0
            ? Math.min(requestedPage, 1000)
            : 1,
        limit: LIST_LIMITS.includes(requestedLimit) ? requestedLimit : 10,
    };
};
