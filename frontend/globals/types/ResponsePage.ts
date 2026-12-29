interface ResponsePage<T> {
  items: T[];
  total: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export default ResponsePage;
