import { isArray } from '../Lang'

/**
 * @description myFlat 原理
 * @param level 层级
 * @return iterator 返回扁平化后的数据
 */
Array.prototype.myFlat = function (level = 1) {
  let iterator = this
  let arr: any[] = []

  // level 为 Infinity
  // 不考虑数组中包含对象元素
  if (level === Infinity) {
    return JSON.parse('[' + iterator.toString() + ']')
  }
  // level 不为 Infinity
  while (level) {
    iterator.forEach((item) => {
      if (!isArray(item)) {
        arr.push(item)
      } else {
        arr = [...arr, ...item]
      }
    })
    iterator = arr
    arr = []
    level--
  }
  return iterator
}

// const arr = [1, [2, 3], [4, [5, [6]]]]
// console.log(arr.flat()) // [ 1, 2, 3, 4, [ 5, [ 6 ] ] ]
// console.log(arr.flat(2)) // [ 1, 2, 3, 4, 5, [ 6 ] ]
// console.log(arr.flat(3)) // [ 1, 2, 3, 4, 5, 6 ]
// console.log(arr.flat(Infinity)) // [ 1, 2, 3, 4, 5, 6 ]

// console.log(arr.myFlat())
