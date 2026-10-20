/**
 * @description 创建一个删除所有错误值的数组。值 false、null、0、""、undefined 和 NaN 是错误的.
 * @function compact(Array)
 * @param array(Array): 要处理的数组
 * @return (Array): 返回过滤值的新数组
 * @example
   compact([0, 1, false, 2, '', 3, null, NaN]);
   // => [1, 2, 3]
 */
export const compact = (array: any[]) => {
  let arr = []
  let length = array.length
  for (let i = 0; i < length; i++) {
    let value = array[i]
    if (value) arr.push(value)
  }
  return arr
}
