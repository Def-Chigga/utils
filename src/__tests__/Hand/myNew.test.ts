import { describe, expect, test } from '@jest/globals'
import { myNew } from '../../Hand/myNew'

describe('测试 myNew', function () {
  // 测试案例
  test('第一个参数为函数格式', () => {
    let value: any = '123'
    let p = myNew(value)
    expect(p).toBe(value)
  })
  test('实例继承构造函数的原型', () => {
    function Person(name: string) {
      // @ts-ignore
      this.name = name
    }
    let p = myNew(Person, 'chigga')
    let res = p instanceof Person
    expect(res).toBe(true)
  })
  test('构造函数如果返回对象，实例为该对象', () => {
    let obj = {
      age: 26
    }
    function Person(name: string) {
      // @ts-ignore
      this.name = name
      return obj
    }
    let p = myNew(Person, 'chigga')
    expect(p).toEqual(obj)
  })
  test('构造函数如果返回非对象，实例为创建的新对象', () => {
    function Person(name: string) {
      // @ts-ignore
      this.name = name
      return 666
    }
    let p = myNew(Person, 'chigga')
    expect(p.name).toBe('chigga')
  })
})
