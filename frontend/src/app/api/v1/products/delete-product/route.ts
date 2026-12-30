import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { endpoints } from '@/lib/constants/endpoints';
import { apiServerService } from '@/lib/services/api/server';
import { routeErrorHandler } from '@/lib/utils/shared/error-handler';
import { DeleteProductResponse } from '@/interfaces/product';

export async function DELETE(req: NextRequest) {
  try {
    const { handle } = await req.json();

    const res = await apiServerService.delete<DeleteProductResponse>(
      `${endpoints.products.base}/${handle}`
    );

    const response = NextResponse.json(
      { message: res.message },
      {
        status: 200,
      }
    );

    return response;
  } catch (err: unknown) {
    return routeErrorHandler(err);
  }
}
