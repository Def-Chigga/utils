/**
 * @description 获取数组的第一个元素。
 * @function first(Array)
 * @param array (Array): 要查询的数组。
 * @return (*): 返回数组的第一个元素。
 * @example
   first([1, 2, 3]);
   // => 1

   first([]);
   // => undefined
 */
export const first = (array: any[]) => {
  return array && array.length ? array[0] : undefined
}
