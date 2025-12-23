import React from 'react';
import HelperCard from './HelperCard';

export default function HelperList({ items = [] }) {
  return (
    <div>
      {items.map((h) => (
        <HelperCard key={h.id} helper={h} />
      ))}
    </div>
  );
}
