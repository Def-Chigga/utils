/**
 * @description 获取数组/字符串索引 n 处的元素。如果 n 为负数，则返回倒数第 n 个元素。
 * @function _nth(Array | String)
 * @param value(Array | String): 要查询的数组/字符串。
 * @param [n=0] (number): 要返回的元素的索引。
 * @return (*): 返回数组的第 n 个元素。
 * @example
   let Array = ['a', 'b', 'c', 'd'];

   _.nth(Array, 1);
   // => 'b'

   _.nth(Array, -2);
   // => 'c';
 */
function nth(value: any[] | string, n = 0) {
  return value && value.length ? (n >= 0 ? value[n] : value.slice(n)[0]) : undefined
}

let value = ['a', 'b', 'c', 'd']
console.log(nth(value, 1))
// => 'b'

console.log(nth(value, -2))
// => 'c';
