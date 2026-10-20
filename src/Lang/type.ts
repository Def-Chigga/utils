/**
 * @description 获取值数据类型
 * @function getType(value)
 * @param value 值
 * @return string 返回对应值类型字符串（纯小写）
 * @example
 * 原始数据类型
   getType(1) // number
   getType('1') // string
   getType(false) // boolean
   getType(undefined) // undefined
   getType(null) // null
   getType(Symbol()) // symbol
   getType(BigInt(1)) // bigint
 * 引用数据类型
   getType({}) // object
   getType([]) // array
   getType(function () {}) // function
   getType(new Date()) // date
   getType(Math) // math
   getType(/1/) // regexp
 * 特殊类型
   getType(NaN) // number
 */
export function getType<T>(value: T): string {
  return typeof value !== 'object'
    ? typeof value
    : Object.prototype.toString.call(value).slice(8, -1).toLowerCase()
}

/**
 * @description 类型封装 - 高阶函数
 * @function type(str)
 * @param str 传入类型字符串
 * @return {function(*=): boolean} 返回类型判断函数
 * @example
   const isArray = type('array')
   isArray([]) // true
 */
function type(str: string) {
  return function <T>(value: T): boolean {
    return getType(value) === str
  }
}

// 原始数据类型
const isNumber = type('number')
const isString = type('string')
const isBoolean = type('boolean')
const isUndefined = type('undefined')
const isNull = type('null')
const isSymbol = type('symbol')
const isBigint = type('bigint')

/**
 * @description 判断是否为原始数据类型 number | string | boolean | undefined | null | symbol | bigint。
 * @function isPrimitive(value)
 * @param value (*): 要判断的值。
 * @return (boolean): 返回布尔值。
 * @example
   isPrimitive('def')
   => true
 */
export const isPrimitive = <T>(value: T): boolean =>
  (typeof value !== 'object' && typeof value !== 'function') || value === null

// 引用数据类型
const isObject = type('object')
const isArray = Array.isArray ? <T>(value: T): boolean => Array.isArray(value) : type('array')
const isFunction = type('function')
const isDate = type('date')
const isMath = type('math')
const isRegExp = type('regexp')

/**
 * @description 判断是否为引用数据类型 object | array | function | date | math | regexp。
 * @function isReference(value)
 * @param value (*): 要判断的值。
 * @return (boolean): 返回布尔值。
 * @example
   isReference({})
   => true
 */
export const isReference = <T>(value: T): boolean => !isPrimitive(value)
// export const isReference = <T>(value: T): boolean =>
//   (typeof value === 'object' || typeof value === 'function') && value !== null

export {
  isNumber,
  isString,
  isBoolean,
  isUndefined,
  isNull,
  isSymbol,
  isBigint,
  isObject,
  isArray,
  isFunction,
  isDate,
  isMath,
  isRegExp
}
