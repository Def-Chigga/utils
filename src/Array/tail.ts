/**
 * @description 获取除数组/字符串的第一个元素之外的所有元素。
 * @function _.tail(Array | String)
 * @param value(Array | String): 要查询的数组。
 * @return (Array): 返回数组的切片。
 * @example
   _.tail([1, 2, 3]);
   // => [2, 3]

   _.tail([]);
   // => undefined
 */
function tail(value: any[] | string) {
  return value && value.length ? value.slice(1) : undefined
}
let newArr = tail([1, 2, 3, 4])
console.log(newArr)
