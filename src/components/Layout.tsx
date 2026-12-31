import { Outlet } from 'react-router';

export default function Layout() {
  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <Outlet />
    </div>
  );
}
