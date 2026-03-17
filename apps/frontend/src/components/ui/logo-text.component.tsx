import React from 'react';
import { BRAND_NAME } from '@gitroom/helpers/utils/branding';

export const LogoTextComponent = () => {
  return (
    <div className="flex items-center gap-3 text-white" aria-label={BRAND_NAME}>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#612BD3] text-lg font-semibold text-white shadow-[0_10px_30px_rgba(97,43,211,0.35)]">
        L
      </div>
      <div className="text-[30px] font-semibold leading-none tracking-[-0.05em]">
        {BRAND_NAME}
      </div>
    </div>
  );
};
