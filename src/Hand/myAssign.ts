/**
 * @description myAssign 原理
 * @param target 目标对象
 * @param source 资源对象数组
 */
export function myAssign(target: Record<any, any>, ...source: object[]) {
  source.forEach((obj) => {
    Object.entries(obj).forEach(([key, value]) => {
      // 判断是否是自身的属性，而不是原型链上继承的
      if (obj.hasOwnProperty(key)) {
        target[key] = value
      }
    })
  })
  return target
}

let obj1 = {
  name: '111'
}
let obj2 = {
  name: '222',
  age: 18,
  car: {
    name: 'car',
    color: 'red'
  }
}
// let o = Object.assign(obj1, obj2, { aaa: 666 })
// console.log(o)
// o.car.name = 'carcar'
// console.log(obj1)
// console.log(obj2)
// console.log(o == obj1)
// console.log(o == obj2)

// let o = myAssign(obj1, obj2, { aaa: 666 })
// console.log(o)
// o.car.name = 'carcar'
// console.log(obj1)
// console.log(obj2)
// console.log(o == obj1)
// console.log(o == obj2)
