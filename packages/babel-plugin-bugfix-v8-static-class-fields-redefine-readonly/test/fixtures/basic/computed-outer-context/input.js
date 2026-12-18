function f() {
  class A {
    static [this.key] = 1;
    static [arguments[0]] = 2;
  }
}

async function g() {
  class A {
    static [await key()] = 1;
  }
}

function* h() {
  class A {
    static [yield] = 1;
  }
}

function i(A = class { static [key()] = 1 }) {}
