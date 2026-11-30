import React from 'react';
import OwnerDashboardMain from './Dashboardowner';
import { getUserSession } from '@/lib/core/session';
import { getOwnerProperty } from '@/lib/api/getOwnerProperty';
import { getBookingAllData } from '@/lib/api/bookingData';
import { getListData, normalizeListParams } from '@/lib/api/listResponse';

const page = async ({ searchParams }) => {
    const params = await searchParams;
    const session = await getUserSession()
    const userEmail = session?.email
    const propertiesParams = normalizeListParams(params?.propertiesPage, params?.propertiesLimit);
    const propertyResponsePromise = getOwnerProperty(userEmail, propertiesParams);
    const defaultPropertyResponsePromise = propertiesParams.page === 1 && propertiesParams.limit === 10
        ? propertyResponsePromise
        : getOwnerProperty(userEmail, { page: 1, limit: 10 });
    const [ownerProperty, defaultOwnerPropertyResponse, BookingResponse] = await Promise.all([
        propertyResponsePromise,
        defaultPropertyResponsePromise,
        getBookingAllData(),
    ]);
    const defaultOwnerProperty = getListData(defaultOwnerPropertyResponse);
    const BookingData = getListData(BookingResponse);
    console.log(ownerProperty);
    
    
    return (
        <div>
            <OwnerDashboardMain
                ownerProperty={ownerProperty}
                defaultOwnerProperty={defaultOwnerProperty}
                BookingData={BookingData}
            />
        </div>
    );
};

export default page;