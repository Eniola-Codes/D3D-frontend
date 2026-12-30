import {
  BadgeCheck,
  Headset,
  ChartNoAxesCombined,
  MessageCircleMore,
  PackagePlus,
  ShoppingBag,
} from 'lucide-react';
import { routes } from '../constants/page-routes';

export const sidebarNavData = {
  Overview: [
    {
      name: 'Analytics',
      url: routes.dashboard.path.base,
      icon: ChartNoAxesCombined,
      comingSoon: true,
    },
  ],
  myStore: [
    {
      name: 'Create Products',
      url: `${routes.dashboard.path.base}${routes.dashboard.path.createProducts}`,
      icon: PackagePlus,
    },
    {
      name: 'My Products',
      url: `${routes.dashboard.path.base}${routes.dashboard.path.myProducts}`,
      icon: ShoppingBag,
    },
  ],
};

export const menuItems = [
  { label: 'Account', icon: BadgeCheck, url: '/account' },
  { label: 'Support', icon: Headset, url: '/support' },
  { label: 'Feedback', icon: MessageCircleMore, url: '/feedback' },
];

export const SIDEBAR_COOKIE_NAME = 'sidebar_state';
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
export const SIDEBAR_WIDTH = '15rem';
export const SIDEBAR_TABLET_WIDTH = '12rem';
export const SIDEBAR_MOBILE_WIDTH = '16rem';
export const SIDEBAR_WIDTH_ICON = '3rem';
export const MOBILE_BREAKPOINT = 640;
export const TABLET_BREAKPOINT = 1024;

export const labelMap: Record<string, string> = {
  dashboard: 'Analytics',
  products: 'My Products',
  create: 'Create Products',
};
