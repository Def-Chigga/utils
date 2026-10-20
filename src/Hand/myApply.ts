/**
 * @description myApply 原理
 * @param context 上下文对象
 * @param args 参数
 */
Function.prototype.myApply = function (context: any, args: any[]) {
  context.fn = this
  let res = context.fn(...args)
  delete context.fn
  return res
}

// function foo(a: number, b: string) {
//   // @ts-ignore
//   console.log(this.name)
//   console.log(a)
//   console.log(b)
// }
// let obj = {
//   name: 'chigga'
// }
// // foo.apply(obj, [111, '222'])
//
// foo.myApply(obj, [111, '222'])
