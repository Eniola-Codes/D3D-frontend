'use client';

import { useState, type MouseEvent } from 'react';
import { CircleEllipsis, ShoppingCart, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DeleteProductDialog } from '@/components/dashboard/products/components/product-details/product-actions/delete-product-dialog';

function stopCardNavigation(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

export function ProductItemActions({ title, handle }: { title: string; handle: string }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label="Product actions"
            className="relative z-1 flex size-7 shrink-0 cursor-pointer items-center justify-center border-none outline-none"
            onClick={stopCardNavigation}
          >
            <CircleEllipsis className="size-6" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" onClick={stopCardNavigation}>
          <DropdownMenuItem className="cursor-pointer" onSelect={() => {}}>
            <ShoppingCart />
            Import to Shopify
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer"
            variant="destructive"
            onSelect={() => setConfirmOpen(true)}
          >
            <Trash2 />
            Delete product
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteProductDialog
        title={title}
        handle={handle}
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
      />
    </>
  );
}
