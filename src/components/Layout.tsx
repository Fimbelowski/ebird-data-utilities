import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return <div className="min-h-screen p-8">{children}</div>;
}
