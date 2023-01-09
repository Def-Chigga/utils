const _ = require('lodash')
/**
 * @description 获取数组索引 n 处的元素。如果 n 为负数，则返回倒数第 n 个元素。
 * @function _nth(Array)
 * @param array(Array): 要查询的数组。
 * @param [n=0] (number): 要返回的元素的索引。
 * @return (*): 返回数组的第 n 个元素。
 * @example
   let Array = ['a', 'b', 'c', 'd'];

   _.nth(Array, 1);
   // => 'b'

   _.nth(Array, -2);
   // => 'c';
 */
function nth(array, n = 0) {
  if(typeof n !== 'number') return undefined
  return (array && array.length) ? (n >= 0 ? array[n] : array.slice(n)[0]) : undefined
}

let array = ['a', 'b', 'c', 'd'];
console.log(nth(array, 1));
// => 'b'

console.log(nth(array, -2));
// => 'c';

// _.nth()
/*
function _nth(Array) {
  return (Array && Array.length) ? baseNth(Array, toInteger(n)) : undefined;
}

function baseNth(Array, n) {
  var length = Array.length;
  if (!length) {
    return;
  }
  n += n < 0 ? length : 0;
  return isIndex(n, length) ? Array[n] : undefined;
}

var INFINITY = 1 / 0,
    MAX_SAFE_INTEGER = 9007199254740991,
    MAX_INTEGER = 1.7976931348623157e+308,
    NAN = 0 / 0;
var reIsUint = /^(?:0|[1-9]\d*)$/;
function isIndex(value, length) {
  var type = typeof value;
  length = length == null ? MAX_SAFE_INTEGER : length;

  return !!length &&
    (type == 'number' ||
      (type != 'symbol' && reIsUint.test(value))) &&
        (value > -1 && value % 1 == 0 && value < length);
}
*/
