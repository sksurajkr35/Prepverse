import React from 'react';

export const CoolBackdrop: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden" aria-hidden="true">
    <div className="cool-grid-bg absolute inset-0" />
    <div className="orb-drift-1 absolute -left-[12%] -top-[18%] h-[34rem] w-[40rem] rounded-full blur-[110px]"
         style={{ background: 'radial-gradient(circle, rgba(5,196,158,.22), transparent 68%)' }} />
    <div className="orb-drift-2 absolute -right-[16%] -top-[8%] h-[38rem] w-[44rem] rounded-full blur-[110px]"
         style={{ background: 'radial-gradient(circle, rgba(139,92,246,.18), transparent 68%)' }} />
    <div className="orb-drift-3 absolute -bottom-[22%] left-[28%] h-[32rem] w-[36rem] rounded-full blur-[110px]"
         style={{ background: 'radial-gradient(circle, rgba(139,92,246,.1), transparent 70%)' }} />
  </div>
);

export default CoolBackdrop;