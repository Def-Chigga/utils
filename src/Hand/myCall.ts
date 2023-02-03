/**
 * @description myCall 原理
 * @param context 上下文对象
 * @param args 参数
 */
Function.prototype.myCall = function (context: any, ...args: any[]) {
  /*
  let obj = {
    name: 'chigga'
  }
  */
  context = context || window
  /*
  let obj = {
    name: 'chigga',
    fn: foo
  }
  */
  context.fn = this // this 值为调用函数 foo
  /*
  let res = obj.foo(...args)
  */
  let res = context.fn(...args)
  /*
   delete obj.foo
  */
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
// // foo.call(obj, 111, '222')
//
// foo.myCall(obj, 111, '222')
