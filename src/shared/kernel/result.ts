/**
 * Staff+ Enterprise Kernel: Functional Result Monad wrapping deterministic outcomes.
 * Guarantees explicit return signatures preventing unhandled application side-effects.
 */
export class Result<T, E = Error> {
  private constructor(
    public readonly isSuccess: boolean,
    public readonly error?: E,
    private readonly _value?: T
  ) {}

  public get getValue(): T {
    if (!this.isSuccess || this._value === undefined) {
      throw new Error("Illegal access boundary: Attempted to extract value from failed Result state.");
    }
    return this._value;
  }

  public static ok<U>(value: U): Result<U, never> {
    return new Result<U, never>(true, undefined, value);
  }

  public static fail<U, F>(error: F): Result<U, F> {
    return new Result<U, F>(false, error, undefined);
  }
}
