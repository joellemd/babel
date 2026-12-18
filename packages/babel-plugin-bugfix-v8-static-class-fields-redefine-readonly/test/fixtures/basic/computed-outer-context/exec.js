function f() {
  return class {
    static [this.key] = 1;
    static [arguments[0]] = 2;
  };
}
expect(Object.entries(f.call({ key: "a" }, "b"))).toEqual([["a", 1], ["b", 2]]);

function* g() {
  return class {
    static [yield] = 1;
  };
}
const it = g();
it.next();
expect(Object.entries(it.next("a").value)).toEqual([["a", 1]]);

function h(A = class { static [String("a")] = 1 }) {
  return A;
}
expect(Object.entries(h())).toEqual([["a", 1]]);

expect(() => {
  class A {
    static [A.name] = 1;
  }
}).toThrow(ReferenceError);

return (async () => {
  class A {
    static [await "a"] = 1;
  }
  expect(Object.entries(A)).toEqual([["a", 1]]);
})();
