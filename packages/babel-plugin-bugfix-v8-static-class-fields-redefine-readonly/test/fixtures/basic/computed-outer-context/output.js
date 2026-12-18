var _key;
function f() {
  var _this$key, _arguments$;
  class A {
    static [_this$key = babelHelpers.toPropertyKey(this.key)] = babelHelpers.defineProperty(this, _this$key, 1)[_this$key];
    static [_arguments$ = babelHelpers.toPropertyKey(arguments[0])] = babelHelpers.defineProperty(this, _arguments$, 2)[_arguments$];
  }
}
async function g() {
  var _await$key;
  class A {
    static [_await$key = babelHelpers.toPropertyKey(await key())] = babelHelpers.defineProperty(this, _await$key, 1)[_await$key];
  }
}
function* h() {
  var _yield;
  class A {
    static [_yield = babelHelpers.toPropertyKey(yield)] = babelHelpers.defineProperty(this, _yield, 1)[_yield];
  }
}
function i(A = class {
  static [_key = babelHelpers.toPropertyKey(key())] = babelHelpers.defineProperty(this, _key, 1)[_key];
}) {}
