import { Link } from 'react-router';
import { Outlet } from 'react-router';

const EBIRD_URL = 'https://ebird.org/home';
const FEEDBACK_URL = 'https://forms.gle/q19YKgzfrK4f4yXh6';
const SOURCE_CODE_URL = 'https://github.com/Fimbelowski/ebird-data-utilities';

export default function Layout() {
  return (
    <div className="bg-gray-100 flex flex-col max-w-screen min-h-screen pt-8">
      <div className="flex flex-col flex-1 max-w-screen mx-auto px-8">
        <Outlet />
      </div>
      <footer className="flex gap-1 justify-end py-4 pr-8 text-blue-700">
        <Link className="hover:underline" target="_blank" to={EBIRD_URL}>
          eBird
        </Link>{' '}
        -{' '}
        <Link className="hover:underline" target="_blank" to={FEEDBACK_URL}>
          Feedback
        </Link>{' '}
        -{' '}
        <Link className="hover:underline" target="_blank" to={SOURCE_CODE_URL}>
          Source Code
        </Link>
      </footer>
    </div>
  );
}
