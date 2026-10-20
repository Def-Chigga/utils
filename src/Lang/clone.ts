import { isObject, isArray } from './type'

/**
 * @description 创建一个 value 的浅拷贝。
 * @function clone(value)
 * @param value (*): 要拷贝的值
 * @return (*): 返回拷贝后的值。
 * @example
   const objects = [{ 'a': 1 }, { 'b': 2 }];

   const shallow = clone(objects);
   console.log(shallow[0] === objects[0]);
   // => true
 */
export const clone = (value: any) => {
  return isObject(value) ? { ...value } : isArray(value) ? [...value] : value
}
