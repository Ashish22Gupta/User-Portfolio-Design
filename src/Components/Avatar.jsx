import React, { useEffect, useState } from 'react';
import { User2 } from 'lucide-react';

const initialsOf = (name) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

const Avatar = ({ src, name = '', className = 'h-8 w-8', textClass = 'text-xs' }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${className} rounded-full object-cover flex-shrink-0`}
      />
    );
  }

  const initials = initialsOf(name);
  return (
    <div
      aria-hidden="true"
      className={`${className} ${textClass} rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold flex-shrink-0`}
    >
      {initials || <User2 className="h-1/2 w-1/2" />}
    </div>
  );
};

export default Avatar;
