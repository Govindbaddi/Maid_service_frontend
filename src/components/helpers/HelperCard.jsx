import React from 'react';

export default function HelperCard({ helper }) {
  return <div>{helper?.name || 'Helper'}</div>;
}
