'use client';

import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImportProductButton from '@/components/dashboard/products/components/product-details/product-actions/import-product-button';
import { DeleteProductDialog } from '@/components/dashboard/products/components/product-details/product-actions/delete-product-dialog';
import type { Product } from '@/interfaces/product';

export function ProductDetailActions({
  product,
  disabled,
}: {
  product: Product;
  disabled?: boolean;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <div className="mt-4 space-y-3">
        <ImportProductButton product={product} className="w-full" disabled={disabled} />
        <div className="grid grid-cols-2 gap-2">
          <Button type="button" variant="outline" className="w-full" onClick={() => {}}>
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
          <Button
            type="button"
            variant="outline"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive w-full"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <DeleteProductDialog
        title={product.title}
        handle={product.handle}
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
      />
    </>
  );
}
