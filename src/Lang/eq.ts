/**
 * @description 执行 SameValueZero 比较两者的值，来确定它们是否相等。
 * @function eq(value, other)
 * @param value (*): 要比较的值。
 * @param other (*): 另一个要比较的值。
 * @return (boolean): 如果两个值相等返回 true ，否则返回 false 。
 * @example
   const object = { 'a': 1 };
   const other = { 'a': 1 };

   eq(object, object);
   // => true

   eq(object, other);
   // => false

   eq('a', 'a');
   // => true

   eq('a', Object('a'));
   // => false

   eq(NaN, NaN);
   // 默认 NaN !== NaN 此方法比较为相等
   // => true
 */
export const eq = (value: any, other: any): boolean => {
  return value === other || (value !== value && other !== other)
}
