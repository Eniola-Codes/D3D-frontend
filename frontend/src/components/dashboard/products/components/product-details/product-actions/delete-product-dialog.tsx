'use client';

import { useState } from 'react';
import { Dialog } from 'radix-ui';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { routes } from '@/lib/constants/page-routes';
import { deleteProduct } from '@/lib/utils/dashboard/product';

export function DeleteProductDialog({
  title,
  handle,
  open,
  onOpenChange,
}: {
  title: string;
  handle: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isDeleting, setIsDeleting] = useState(false);
  const productsPath = `${routes.dashboard.path.base}${routes.dashboard.path.myProducts}`;

  const handleDelete = async () => {
    setIsDeleting(true);
    const deleted = await deleteProduct(handle);
    setIsDeleting(false);

    if (!deleted) return;

    onOpenChange(false);

    if (pathname === productsPath) {
      router.refresh();
      return;
    }

    router.push(productsPath);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content className="bg-background data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border p-5 shadow-lg">
          <Dialog.Title className="text-base font-semibold">Delete product</Dialog.Title>
          <Dialog.Description className="text-muted-foreground mt-2 text-sm">
            Are you sure you want to delete <span className="text-foreground">{title}</span>? This
            permanently removes the product and all of its variants.
          </Dialog.Description>
          <div className="mt-5 flex justify-end gap-2">
            <Dialog.Close asChild>
              <Button type="button" variant="outline" size="sm" disabled={isDeleting}>
                Cancel
              </Button>
            </Dialog.Close>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={isDeleting}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
