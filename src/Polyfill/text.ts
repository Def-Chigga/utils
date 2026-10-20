/**
 * @description dom 文本内容设置
 * @param el 元素
 * @param content 内容
 */
export function text(el: HTMLElement, content: string) {
  if ('textContent' in el) {
    el.textContent = content
  } else {
    el.innerText = content
  }
}
