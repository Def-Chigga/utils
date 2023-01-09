import { compact } from '../../Array'

console.log(compact([0, 1, false, 2, '', 3, null, NaN]))
// => [1, 2, 3]
