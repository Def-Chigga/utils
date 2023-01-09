import {
  getType,
  isArray,
  isBigint,
  isBoolean,
  isDate,
  isFunction,
  isMath,
  isNull,
  isNumber,
  isObject,
  isPrimitive,
  isReference,
  isRegExp,
  isString,
  isSymbol,
  isUndefined
} from '../../Lang'

// 获取数据类型
console.log(getType(7))

// 原始数据类型
console.log('isNumber', isNumber(7), isPrimitive(7))
console.log('isString', isString('def'), isPrimitive('def'))
console.log('isBoolean', isBoolean(true), isPrimitive(true))
console.log('isUndefined', isUndefined(undefined), isPrimitive(undefined))
console.log('isNull', isNull(null), isPrimitive(null))
console.log('isSymbol', isSymbol(Symbol('chigga')), isPrimitive(Symbol('chigga')))
console.log('isBigint', isBigint(BigInt(666)), isPrimitive(BigInt(666)))

// 引用数据类型
console.log('isObject', isObject({}), isReference({}))
console.log('isArray', isArray([]), isReference([]))
console.log(
  'isFunction',
  isFunction(function () {}),
  isReference(function () {})
)
console.log('isDate', isDate(new Date()), isReference(new Date()))
console.log('isMath', isMath(Math), isReference(Math))
console.log('isRegExp', isRegExp(/1/), isReference(/1/))
