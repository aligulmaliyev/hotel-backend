export function buildWhere<T extends Record<string, any>>(query: T): Partial<T> {
  const where: Partial<T> = {};
  for (const key in query) {
    if (query[key] !== undefined && query[key] !== null) {
      where[key] = /^\d+$/.test(query[key]) ? (Number(query[key]) as T[typeof key]) : query[key];
    }
  }
  return where;
}
