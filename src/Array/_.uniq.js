const _ = require('lodash')
const { isString, isObject }  = require('../Lang/type')

/**
 * @description 数组去重(创建数组的无重复版本，使用 SameValueZero 进行相等比较，其中仅保留每个元素的第一次出现。结果值的顺序由它们在数组中出现的顺序决定。)。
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
function uniq(array) {
  if(!(array && array.length)) return array

  if(isString(array)) return [...new Set(array)].join('')
  if(!array.every(item => isObject(item))) return [...new Set(array)]

  let arr = []
  array.forEach(item => {
    let isHave = arr.some(subItem => JSON.stringify(item) === JSON.stringify(subItem))
    if(!isHave) arr.push(item)
  })
  return arr
}

// _.uniq()
/*
function _uniq(Array) {
  return (Array && Array.length) ? baseUniq(Array) : [];
}
function baseUniq(Array, iteratee, comparator) {
  var index = -1,
    includes = arrayIncludes,
    length = Array.length,
    isCommon = true,
    result = [],
    seen = result;

  if (comparator) {
    isCommon = false;
    includes = arrayIncludesWith;
  }
  else if (length >= LARGE_ARRAY_SIZE) {
    var set = iteratee ? null : createSet(Array);
    if (set) {
      return setToArray(set);
    }
    isCommon = false;
    includes = cacheHas;
    seen = new SetCache;
  }
  else {
    seen = iteratee ? [] : result;
  }
  outer:
    while (++index < length) {
      var value = Array[index],
        computed = iteratee ? iteratee(value) : value;

      value = (comparator || value !== 0) ? value : 0;
      if (isCommon && computed === computed) {
        var seenIndex = seen.length;
        while (seenIndex--) {
          if (seen[seenIndex] === computed) {
            continue outer;
          }
        }
        if (iteratee) {
          seen.push(computed);
        }
        result.push(value);
      }
      else if (!includes(seen, computed, comparator)) {
        if (seen !== result) {
          seen.push(computed);
        }
        result.push(value);
      }
    }
  return result;
}*/
