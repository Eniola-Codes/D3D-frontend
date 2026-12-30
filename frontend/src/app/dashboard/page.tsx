import DashboardLayout from '@/components/dashboard/layout/components';
import { ChartNoAxesCombined } from 'lucide-react';

export const metadata = {
  title: 'Analytics',
  description: 'Store analytics for One-list.',
};

export default async function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="max-w-md space-y-4 text-center">
          <div className="flex justify-center">
            <div className="bg-muted flex h-20 w-20 items-center justify-center rounded-full">
              <ChartNoAxesCombined className="text-muted-foreground h-10 w-10" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-foreground text-xl font-bold sm:text-2xl">
              Analytics is coming soon
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              We are building store insights for your products and sales. Check back later.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
