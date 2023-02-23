/**
 * @description 防抖
 * @param cb 回调函数
 * @param delay 延迟
 * @return cb() 函数执行
 */
export function debounce(cb: Function, delay: 300) {
  let timerId: NodeJS.Timeout | null = null
  return function (...args: any[]) {
    if (timerId) {
      clearTimeout(timerId)
      timerId = null
    }
    timerId = setTimeout(() => {
      // @ts-ignore
      cb.apply(this, args)
    }, delay)
  }
}
