import React from 'react';
import TenantDashboardMain from './TenantDashboardMain';
import { getUserSession } from '@/lib/core/session';
import { getBookingUserData } from '@/lib/api/bookingData';
import { getFavoriteData } from '@/lib/api/favoriteData';
import { normalizeListParams } from '@/lib/api/listResponse';


const page = async ({ searchParams }) => {
    const params = await searchParams;
    const session = await getUserSession()
    const userId = session?.id
    const bookingsParams = normalizeListParams(params?.bookingsPage, params?.bookingsLimit);
    const favoritesParams = normalizeListParams(params?.favoritesPage, params?.favoritesLimit);
    const bookingResponsePromise = getBookingUserData(userId, bookingsParams);
    const defaultBookingResponsePromise = bookingsParams.page === 1 && bookingsParams.limit === 10
        ? bookingResponsePromise
        : getBookingUserData(userId, { page: 1, limit: 10 });
    const [UserBooking, FavoriteProperty, SummaryBookings] = await Promise.all([
        bookingResponsePromise,
        getFavoriteData(userId, favoritesParams),
        defaultBookingResponsePromise,
    ]);
    console.log(UserBooking);
    
    
    return (
        <div>
            <TenantDashboardMain
                FavoriteProperty={FavoriteProperty}
                UserBooking={UserBooking}
                SummaryBookings={SummaryBookings}
            />
        </div>
    );
};

export default page;