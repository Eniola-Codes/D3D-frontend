import { endpoints } from '@/lib/constants/endpoints';
import axios from 'axios';
import type { DeleteProductResponse } from '@/interfaces/product';

export const productService = {
  async deleteProduct(handle: string) {
    return axios.delete<DeleteProductResponse>(
      `${endpoints.base}${endpoints.products.base}${endpoints.products.deleteProduct}`,
      { withCredentials: true, data: { handle } }
    );
  },
};
