import React from 'react';
import AdminOverviewPage from './adminpage';
import { getAllUsers } from '@/lib/api/getAllUser';
import { TotalProperty } from '@/lib/api/allProperty';
import { getBookingAllData } from '@/lib/api/bookingData';
import { normalizeListParams } from '@/lib/api/listResponse';

const MainAdminPage = async ({ searchParams }) => {
    const params = await searchParams;
    const usersParams = normalizeListParams(params?.page, params?.limit);
    const propertiesParams = normalizeListParams(params?.propertiesPage, params?.propertiesLimit);
    const bookingsParams = normalizeListParams(params?.bookingsPage, params?.bookingsLimit);
    const bookingSummaryPromise = getBookingAllData();
    const bookingsForListPromise = bookingsParams.page === 1 && bookingsParams.limit === 10
        ? bookingSummaryPromise
        : getBookingAllData(bookingsParams);
    const [payload, allproperty, allBookingData, bookingsForList] = await Promise.all([
        getAllUsers(usersParams),
        TotalProperty(propertiesParams),
        bookingSummaryPromise,
        bookingsForListPromise,
    ]);
    console.log(allproperty,"admin");
    
    return (
        <div>
            <AdminOverviewPage
                allBookingData={allBookingData}
                bookingsForList={bookingsForList}
                allproperty={allproperty}
                allusers={payload}
            />
        </div>
    );
};

export default MainAdminPage;