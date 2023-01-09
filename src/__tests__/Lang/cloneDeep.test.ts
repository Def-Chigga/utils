import { cloneDeep } from '../../Lang'

const objects = [{ a: 1 }, { b: 2 }]

const shallow = cloneDeep(objects)
console.log(shallow[0] === objects[0])
// => false
