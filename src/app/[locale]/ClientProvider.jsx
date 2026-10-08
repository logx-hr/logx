'use client';

import React, { useEffect, useState } from "react";
import { NextIntlClientProvider } from 'next-intl';
import { usePathname } from "next/navigation";
import Loading from "~/components/Section/Common/Loading/Loading";

export default function ClientProvider({ locale, messages, children }) {
    const [isLoading, setIsLoading] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 200); // Adjust the loading duration as needed

        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <NextIntlClientProvider
            locale={locale}
            messages={messages}
            timeZone="Europe/Zagreb"
        >
            <Loading isLoading={isLoading} />
            {!isLoading && children}
        </NextIntlClientProvider>
    );
}
