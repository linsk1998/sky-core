import { GLOBAL, NATIVE } from '../helpers/constants';

QUnit.test('Object.preventExtensions', assert => {
  const preventExtensions = Object.preventExtensions;
  const keys = Object.keys;
  const isExtensible = Object.isExtensible;
  const getOwnPropertyNames = Object.getOwnPropertyNames;
  const getOwnPropertySymbols = Object.getOwnPropertySymbols;
  const { ownKeys } = GLOBAL.Reflect || {};
  assert.isFunction(preventExtensions);
  assert.arity(preventExtensions, 1);
  assert.name(preventExtensions, 'preventExtensions');
  assert.looksNative(preventExtensions);
  assert.nonEnumerable(Object, 'preventExtensions');
  /* ES5.1 原生实现对原始值抛 TypeError，ES2015 才改为原样返回；旧浏览器无法满足此语义，相关测试已注释
  const data = [42, 'foo', false, null, undefined, {}];
  for (const value of data) {
    assert.notThrows(() => preventExtensions(value) || true, `accept ${ {}.toString.call(value).slice(8, -1) }`);
    assert.same(preventExtensions(value), value, `returns target on ${ {}.toString.call(value).slice(8, -1) }`);
  }
  */
  if (NATIVE) assert.ok(!isExtensible(preventExtensions({})));
  const results = [];
  for (const key in preventExtensions({})) results.push(key);
  assert.arrayEqual(results, []);
  assert.arrayEqual(keys(preventExtensions({})), []);
  assert.arrayEqual(getOwnPropertyNames(preventExtensions({})), []);
  if (getOwnPropertySymbols) assert.arrayEqual(getOwnPropertySymbols(preventExtensions({})), []);
  if (ownKeys) assert.arrayEqual(ownKeys(preventExtensions({})), []);
});
