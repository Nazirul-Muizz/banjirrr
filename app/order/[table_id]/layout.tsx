import React, { ReactNode } from 'react';

interface TableLayoutProps {
    //params: { table_id: number} | Promise<{ table_id: number}>;
    children: ReactNode;
}

export default function TableLayout( {children }: TableLayoutProps ) {
    const tableId = 1;

    return (
        <main>
            {children}
        </main>
    )
}