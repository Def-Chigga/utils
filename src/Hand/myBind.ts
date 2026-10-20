/**
 * @description myBind 原理
 * @param context 上下文对象
 * @param args 参数
 */
Function.prototype.myBind = function (context: any, ...args: any) {
  return () => {
    // @ts-ignore
    return this.apply(context, args)
  }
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
// // let bar = foo.bind(obj, 123, 'myBind')
// // bar()
//
// let bar = foo.myBind(obj, 666, 'myBind')
// bar()
