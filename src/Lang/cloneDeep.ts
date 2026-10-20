/**
 * 是否是对象类型并且值不为null
 * @param obj 值
 */
import { isPrimitive, isDate, isRegExp, isReference, isFunction } from './type'

/**
 * @description 创建一个 value 的深拷贝。
 * @function cloneDeep(value)。
 * @param value (*): 要深拷贝的值。
 * @param hash (WeakMap): 解决循环引用（WeakMap弱引用，便于释放所占的内存空间）。
 * @return (*): 返回拷贝后的值。
 * @example
   const objects = [{ 'a': 1 }, { 'b': 2 }];

   const shallow = cloneDeep(objects);
   console.log(shallow[0] === objects[0]);
  // => false
 * 总结：
 针对能够遍历对象的不可枚举属性以及 Symbol 类型，我们可以使用 Reflect.ownKeys 方法；
 当参数为 Date、RegExp 类型，则直接生成一个新的实例返回；
 利用 Object 的 getOwnPropertyDescriptors 方法可以获得对象的所有属性，以及对应的特性，顺便结合 Object.create 方法创建一个新对象，并继承传入原对象的原型链；
 利用 WeakMap 类型作为 Hash 表，因为 WeakMap 是弱引用类型，可以有效防止内存泄漏（你可以关注一下 Map 和 weakMap 的关键区别，这里要用 weakMap），作为检测循环引用很有帮助，如果存在循环，则引用直接返回 WeakMap 存储的值
 */
export const cloneDeep = function (value: any, hash = new WeakMap()) {
  // 类型判断
  if (isPrimitive(value)) return value // 原始值类型或值为 null，则直接返回这个值
  if (isDate(value)) return new Date(value) // 日期类型，则直接返回一个新的日期对象
  if (isRegExp(value)) return new RegExp(value) // 正则类型，则直接返回一个新的正则对象

  // 如果循环引用了就用 weakMap 来解决
  if (hash.has(value)) return hash.get(value)
  // 获取对象的所有属性描述
  const allDesc = Object.getOwnPropertyDescriptors(value)
  // 继承对象的原型与属性描述
  const cloneObj = Object.create(Object.getPrototypeOf(value), allDesc)
  // 设置对象到 hash 表
  hash.set(value, cloneObj)
  // 递归循环拷贝
  for (const key of Reflect.ownKeys(value)) { // 遍历所有对象的属性（包括原型上的与不可枚举的、Symbol等等）
    cloneObj[key] =
      isReference(value[key]) && !isFunction(value[key]) ? cloneDeep(value[key], hash) : value[key]
  }
  return cloneObj
}
