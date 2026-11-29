import React from 'react';

const TwoGrid = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-1 z-10">
      {children}
    </div>
  );
}

export default TwoGrid;