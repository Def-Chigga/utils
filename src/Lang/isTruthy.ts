/**
 * @description 判断是否为真值。
 * @function isTruthy(value)
 * @param value: 要判断的值。
 * @return (boolean): 返回布尔值。
 * @example
   isTruthy(7)
   => true
 */
export const isTruthy = (value: any): boolean => {
  // return !isFalsy(value)
  const falsyValue = [false, 0, -0, 0n, '', ``, null, undefined, NaN]
  return !falsyValue.includes(value)
}
