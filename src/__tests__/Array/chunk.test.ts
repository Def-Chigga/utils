import { chunk } from '../../Array'

console.log(chunk(['a', 'b', 'c', 'd'], 1))
// => [['a'], ['b'], ['c'], ['d']]

console.log(chunk(['a', 'b', 'c', 'd'], 2))
// => [['a', 'b'], ['c', 'd']]

console.log(chunk(['a', 'b', 'c', 'd'], 3))
// => [['a', 'b', 'c'], ['d']]
