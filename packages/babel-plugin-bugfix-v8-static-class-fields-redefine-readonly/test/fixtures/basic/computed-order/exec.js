const logs = [];
const log = (name, value) => {
  logs.push(name);
  return value;
};
const key = name => log(name, { toString: () => log(`${name} to string`, name) });

class A extends log("base", class { static k2 = "inherited"; }) {
  static [key("k1")] = log("v1", 1);
  static name = log("name", 2);
  static [key("k2")] = log("v2", this.k2);
  [key("k3")]() {}
  static [key("k4")];
}

expect(logs).toEqual([
  "base",
  "k1",
  "k1 to string",
  "k2",
  "k2 to string",
  "k3",
  "k3 to string",
  "k4",
  "k4 to string",
  "v1",
  "name",
  "v2",
]);
expect(Object.getOwnPropertyDescriptors(A)).toMatchObject({
  k1: { value: 1, writable: true, enumerable: true, configurable: true },
  name: { value: 2, writable: true, enumerable: true, configurable: true },
  k2: { value: "inherited", writable: true, enumerable: true, configurable: true },
  k4: { value: undefined, writable: true, enumerable: true, configurable: true },
});
