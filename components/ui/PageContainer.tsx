"use client";

import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  title?: string;
  withSidebar?: boolean;
  className?: string;
}

export function PageContainer({
  children,
  title,
  withSidebar,
  className = "",
}: PageContainerProps) {
  if (withSidebar) {
    return (
      <div className={`flex min-h-[calc(100vh-3.5rem)] ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className={`mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 ${className}`}>
      {title && (
        <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
          {title}
        </h1>
      )}
      {children}
    </div>
  );
}
