/**
 * @description 获取除数组的最后一个元素之外的所有元素。
 * @function initial(Array)
 * @param array (Array): 要查询的数组。
 * @return (Array): 返回数组的切片。
 * @example
   initial([1, 2, 3]);
   // => [1, 2]

   initial([]);
   // => undefined
 */
export const initial = (array: any[]) => {
  return array && array.length ? array.slice(0, -1) : undefined
}
