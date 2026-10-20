interface IArrayLike<T> {
  readonly length: number
  readonly [n: number]: T
}
export type TList<T> = IArrayLike<T>
