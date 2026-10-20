type TStorageType = 'local' | 'session'

/**
 * @description 浏览器存储
 */
class Storage {
  setItem(type: TStorageType, key: string, value: any) {
    if (type === 'local') {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        localStorage.setItem(key, value)
      }
    } else if (type === 'session') {
      try {
        sessionStorage.setItem(key, JSON.stringify(value))
      } catch {
        sessionStorage.setItem(key, value)
      }
    }
  }
  getItem(type: TStorageType, key: string) {
    let item: string | null = null
    if (type === 'local') {
      item = localStorage.getItem(key)
    } else if (type === 'session') {
      item = sessionStorage.getItem(key)
    }
    try {
      return JSON.parse(item as string)
    } catch {
      return item
    }
  }
  removeItem(type: TStorageType, key: string) {
    if (type === 'local') {
      localStorage.removeItem(key)
    } else if (type === 'session') {
      sessionStorage.removeItem(key)
    }
  }
  clear(type: TStorageType) {
    if (type === 'local') {
      localStorage.clear()
    } else if (type === 'session') {
      sessionStorage.clear()
    }
  }
}

export default new Storage()
