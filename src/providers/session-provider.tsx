'use client';

// Session provider removed - authentication is now handled by external backend
export function AuthSessionProvider({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
