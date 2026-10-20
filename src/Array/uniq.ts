import { isString, isObject } from '../Lang'

/**
 * @description 数组/字符串去重(创建数组的无重复版本，使用 SameValueZero 进行相等比较，其中仅保留每个元素的第一次出现。结果值的顺序由它们在数组中出现的顺序决定。)。
 * @function _.uniq(Array)
 * @param array (Array | String): 要检查的数组或字符串。
 * @return (Array): 返回新的去重数组。
 * @example
   _.uniq([2, 1, 2]);
   // => [2, 1]

   _.uniq(‘121’);
   // => 12

   _.uniq([ { name: 'def', age: null, height: 1.88 }, { name: 'chigga' }, { name: 'def', age: null, height: 1.88 } ]);
   // => [ { name: 'def', age: null, height: 1.88 }, { name: 'chigga' } ]
 */
export function uniq(array: any[] | string) {
  if (isString(array)) return [...new Set(array)].join('')

  if (!Array.isArray(array)) return array
  if (!array.every((item) => isObject(item))) return [...new Set(array)]
  let arr: any[] = []
  array.forEach((item) => {
    let isHave = arr.some((subItem) => JSON.stringify(item) === JSON.stringify(subItem))
    if (!isHave) arr.push(item)
  })
  return arr
}
