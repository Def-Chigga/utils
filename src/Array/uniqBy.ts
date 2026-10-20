import { uniq } from './uniq'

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
function uniqBy(array: any[], iteratee: string) {
  if (!iteratee) return uniq(array)
  let arr: any[] = []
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
  array.forEach((item) => {
    let isHave = arr.some((subItem) => item[iteratee] === subItem[iteratee])
    if (!isHave) arr.push(item)
  })
  return arr
}
let newArray = uniqBy([{ x: 1 }, { x: 2 }, { x: 1 }], 'x')
console.log(newArray)
