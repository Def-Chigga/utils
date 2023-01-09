/**
 * @description 获取数组的最后一个元素。
 * @function last(Array)
 * @param array (Array): 要查询的数组。
 * @return (*): 返回数组的最后一个元素。
 * @example
   last([1, 2, 3]);
   // => 3

   last([]);
   // => undefined
 */
export const last = (array: any[]) => {
  return array && array.length ? array[array.length - 1] : undefined
}
