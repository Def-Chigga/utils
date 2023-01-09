const _ = require('lodash')
/**
 * @description 数组去重(此方法与 _.uniq 类似，不同之处在于它接受 迭代对象，它为数组中的每个元素调用以生成计算唯一性的标准。 结果值的顺序由它们在数组中出现的顺序决定。 使用一个参数调用 迭代对象：)。
 * @function _.uniqBy(Array)
 * @param array (Array): 要检查的数组。
 * @param [iteratee=_.identity] (Function): 每个元素调用的迭代对象。
 * @return (Array): 返回新的去重数组。
 * @example
   _.uniqBy([{ 'x': 1 }, { 'x': 2 }, { 'x': 1 }], 'x');
   // => [{ 'x': 1 }, { 'x': 2 }]
 */
function uniqBy(array, iteratee) {
  if(!(array && array.length)) return []

  if(!iteratee) return [...new Set(array)]

  let arr = []
  /*let valueArr = []
  for (let i = 0; i < Array.length; i++) {
    let item = Array[i]
    valueArr.push(item[iteratee])
  }
  valueArr = [...new Set(valueArr)]
  for (let i = 0; i < Array.length; i++) {
    let item = Array[i]
    valueArr.push(item[iteratee])
    for (let j = 0; j < valueArr.length; j++) {
      let value = valueArr[j]
      if(item[iteratee] === value) {
        arr[j] = item
        item = null
        break
      }
    }
  }
  valueArr = null*/
  array.forEach(item => {
    let isHave = arr.some(subItem => item[iteratee] === subItem[iteratee])
    if(!isHave) arr.push(item)
  })
  return arr
}
let newArray = uniqBy([{ 'x': 1 }, { 'x': 2 }, { 'x': 1 }], 'x')
console.log(newArray);

// _.uniqBy()
/*
function _uniqBy(Array) {
  return (Array && Array.length) ? baseuniqBy(Array) : [];
}
function baseuniqBy(Array, iteratee, comparator) {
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
