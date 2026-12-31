import { useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/yearly-roadmap', { replace: true });
  }, []);

  return null;
}
