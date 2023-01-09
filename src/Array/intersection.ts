/**
 * @description 创建唯一值的数组，这个数组包含所有给定数组都包含的元素（注：可以理解为给定数组的交集）
 * @function intersection(Array)
 * @param array1 (Array): 传入的数组1。
 * @param array2 (Array): 传入的数组2。
 * @return (Array): 返回一个包含所有传入数组交集元素的新数组。
 * @example
   intersection([1, 2, 2, 3, 4], [0, 2, 5]);
   // => [2]
 */
export const intersection = <T>(array1: T[], array2: T[]): T[] => {
  const arr1 = [...new Set(array1)]
  const sArr2 = new Set(array2)
  return arr1.filter((item) => sArr2.has(item))
}
