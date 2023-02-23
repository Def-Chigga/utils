/**
 * @description 节流
 * @param cb 回调函数
 * @param delay 延迟
 * @return cb() 函数执行
 */
export function throttle(cb: Function, delay: 300) {
  // 定时器
  let timerId: NodeJS.Timeout | null = null
  return function (...args: any[]) {
    if (timerId) return
    timerId = setTimeout(() => {
      // @ts-ignore
      cb.apply(this, args)
      timerId = null
    }, delay)
  }
}

/*export function throttle(cb: Function, delay: 300) { // 时间差
  let prevTime = new Date().getTime()
  return function (...args: any[]) {
    let nowTime = new Date().getTime()
    if (nowTime - prevTime > delay) {
      // @ts-ignore
      cb.apply(this, args)
      prevTime = new Date().getTime()
    }
  }
}*/
