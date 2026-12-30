'use client';

import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isActive, toTitle } from '@/lib/utils/dashboard/layout';

type SidebarNavItem = {
  name: string;
  url: string;
  icon: LucideIcon;
  comingSoon?: boolean;
};

export function SidebarLinks({ groupName, items }: { groupName: string; items: SidebarNavItem[] }) {
  const pathname = usePathname();

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>{toTitle(groupName)}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map(item => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton
              isActive={isActive(item.url, pathname)}
              className={clsx(
                'cursor-pointer data-[active=true]:bg-gray-200',
                item.comingSoon && 'pr-12 opacity-50'
              )}
              asChild
            >
              <Link href={item.url}>
                <item.icon />
                <span>{item.name}</span>
              </Link>
            </SidebarMenuButton>
            {item.comingSoon && <SidebarMenuBadge className="opacity-50">Soon</SidebarMenuBadge>}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
