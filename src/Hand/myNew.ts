import { isFunction } from '../Lang'

/**
 * @description new 原理
 * @param constructorFn 传入构造函数
 * @param args 参数
 * @return object 对象
 */
export function myNew(constructorFn: Function, ...args: any[]) {
  // 判断是否为函数
  if (!isFunction(constructorFn)) return constructorFn

  // 1.创建一个新对象并继承传入构造函数的原型
  const obj = Object.create(constructorFn.prototype)
  // 2.执行构造函数，绑定 this 为新对象并传参
  let res = constructorFn.apply(obj, args)
  // 3.判断 res 为非对象的话返回创建的新对象 obj，反之
  return typeof res !== 'object' ? obj : res
}

// function Foo(name: string) {
//   // @ts-ignore
//   this.name = name
//   // @ts-ignore
//   this.age = 18
// }

// let instance = myNew(Foo, 'chigga')
// console.log('instance：', instance)
// console.log(instance.__proto__ == Foo.prototype)
// console.log(Object.getPrototypeOf(instance) == Foo.prototype)
// console.log(instance.constructor == Foo)
// console.log(Foo.prototype.constructor == Foo)
