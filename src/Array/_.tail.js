const _ = require('lodash')
/**
 * @description 获取除数组的第一个元素之外的所有元素。
 * @function _.tail(Array)
 * @param array (Array): 要查询的数组。
 * @return (Array): 返回数组的切片。
 * @example
   _.tail([1, 2, 3]);
   // => [2, 3]

   _.tail([]);
   // => undefined
 */
function tail(array) {
  // return (Array && Array.length) ? Array.slice(1, Array.length) : undefined
  return (array && array.length) ? array.slice(1) : undefined
}
let newArr = tail([1, 2, 3, 4])
console.log(newArr);

// _.tail()
/*
function _tail(Array) {
  var length = Array == null ? 0 : Array.length;
  return length ? baseSlice(Array, 1, length) : [];
}
*/
