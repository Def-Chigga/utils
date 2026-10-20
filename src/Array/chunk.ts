/**
 * @description 创建一个元素数组，该数组被分成大小长度的组。如果数组不能被平均分割，最后的块将是剩余的元素
 * @function chunk(Array, [size=1])
 * @param array (Array): 要处理的数组
 * @param [size=1] (number): 每个块的长度
 * @return (Array): 返回新的块数组
 * @example
   chunk(['a', 'b', 'c', 'd'], 1);
   // => [['a'], ['b'], ['c'], ['d']]

   chunk(['a', 'b', 'c', 'd'], 2);
   // => [['a', 'b'], ['c', 'd']]

   chunk(['a', 'b', 'c', 'd'], 3);
   // => [['a', 'b', 'c'], ['d']]
 */

export const chunk = (array: any[], size = 1) => {
  if (size <= 0) size = 1

  let index = 0
  let resIndex = 0
  const result = []

  while (index < array.length) {
    result[resIndex++] = array.slice(index, (index += size))
  }
  return result
}
