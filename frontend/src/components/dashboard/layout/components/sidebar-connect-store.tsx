'use client';

import { SiAmazon, SiShopify } from 'react-icons/si';
import { SidebarMenu, SidebarMenuItem } from '@/components/ui/sidebar';
import type { IUser } from '../../../../interfaces/user';
import { endpoints } from '@/lib/constants/endpoints';

export const SidebarConnectStore = ({ user: _user }: { user: IUser }) => {
  const handleConnect = () => {
    const url = `${process.env.NEXT_PUBLIC_API_URL}${endpoints.shopify.base}${endpoints.shopify.init}`;
    window.location.href = url;
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <div className="bg-primary rounded-md border border-white/20 px-3 py-4 text-center text-white">
          <div className="flex items-center justify-center -space-x-2">
            <div className="ring-primary flex size-11 items-center justify-center rounded-full bg-white/10 ring-2">
              <SiShopify className="size-6 text-[#95BF47]" />
            </div>
            <div className="ring-primary flex size-11 items-center justify-center rounded-full bg-white/10 ring-2">
              <SiAmazon className="size-6 text-[#FF9900]" />
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-white/70">
            Connect stores to import and manage your products from One-list.
          </p>
          <button
            type="button"
            onClick={handleConnect}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100"
          >
            <SiShopify className="size-4 text-[#95BF47]" />
            Connect Shopify
          </button>
          <div className="mt-2 space-y-2">
            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-gray-900 opacity-50"
            >
              <SiAmazon className="size-4 text-[#FF9900]" />
              Connect Amazon
              <span className="text-[10px] font-medium tracking-wide text-gray-500 uppercase">
                Soon
              </span>
            </button>
          </div>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
