'use client';

import Image from 'next/image';
import { BRAND_NAME } from '@gitroom/helpers/utils/branding';

export const Logo = () => {
  return (
    <Image
      src="/leroy.svg"
      alt={`${BRAND_NAME} logo`}
      width={60}
      height={60}
      className="mt-[8px] min-w-[60px] min-h-[60px]"
    />
  );
};
