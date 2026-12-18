const x = "name";
class A {
  static {
    babelHelpers.defineProperty(this, x, 1);
    babelHelpers.defineProperty(this, "length", 2);
  }
}
