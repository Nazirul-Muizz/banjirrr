import React from 'react';

export default function OrderGroupLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
        {children}
    </main>
  );
}