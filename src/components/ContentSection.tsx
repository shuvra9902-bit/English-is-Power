import { ReactNode } from 'react';

interface ContentSectionProps {
  title?: string;
  children: ReactNode;
}

export function ContentSection({ title, children }: ContentSectionProps) {
  return (
    <div className="animate-fadeIn">
      {title && (
        <h1 className="text-4xl text-[#3d5a80] mb-8 pb-4 border-b-4 border-cyan-600 font-bold">
          {title}
        </h1>
      )}
      {children}
    </div>
  );
}

export function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md mb-8">
      <h3 className="text-[#3d5a80] mb-4 text-2xl font-bold">{title}</h3>
      <div className="leading-relaxed space-y-4 text-gray-700">{children}</div>
    </div>
  );
}
