import React from 'react';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f5f6fa',
            }}
        >
            {children}
        </div>
    );
}