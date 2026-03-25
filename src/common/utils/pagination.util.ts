import { PaginatedResults } from '../interfaces/paginated-results.interface';

export function paginate<T>(
  items: T[],
  page: number,
  limit: number,
): PaginatedResults<T> {
  /**
   * calculamos los indices de inicio y final
   */
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const data = items.slice(startIndex, endIndex);

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);

  return {
    data: data,
    meta: {
      totalItems,
      itemsPerPage: limit,
      totalPages,
      currentPage: page,
    },
  };
}
