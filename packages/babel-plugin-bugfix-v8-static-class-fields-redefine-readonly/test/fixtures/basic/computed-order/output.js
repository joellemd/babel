var _key, _key2, _key3;
class A extends base() {
  static a = 1;
  static [_key = babelHelpers.toPropertyKey(key(1))] = babelHelpers.defineProperty(this, _key, value(1))[_key];
  static {
    babelHelpers.defineProperty(this, "name", 2);
    babelHelpers.defineProperty(this, "length", 3);
  }
  static [_key2 = babelHelpers.toPropertyKey(key(2))] = babelHelpers.defineProperty(this, _key2, value(2))[_key2];
  [key(3)]() {}
  static [_key3 = babelHelpers.toPropertyKey(key(4))] = babelHelpers.defineProperty(this, _key3, void 0)[_key3];
}
