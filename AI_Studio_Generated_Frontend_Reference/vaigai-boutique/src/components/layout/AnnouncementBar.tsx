import React, { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '../../data/navigation';

export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="w-full bg-[var(--wine)] text-[var(--on-dark)] py-2 px-4 text-center text-[13px] leading-none tracking-[0.01em] transition-colors"
      role="region"
      aria-label="Store announcements"
    >
      <p className="truncate font-normal">{ANNOUNCEMENTS[index]}</p>
    </div>
  );
};
