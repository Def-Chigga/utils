/**
 * @description 判断是否为假值。
 * @function isFalsy(value)
 * @param value: 要判断的值。
 * @return (boolean): 返回布尔值。
 * @example
   isFalsy(0)
   => true
 */
export const isFalsy = (value: any): boolean => {
  const falsyValue = [false, 0, -0, 0n, '', ``, null, undefined, NaN]
  return falsyValue.includes(value)
}
