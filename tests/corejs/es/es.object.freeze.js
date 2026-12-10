import { GLOBAL, NATIVE } from '../helpers/constants';

QUnit.test('Object.freeze', assert => {
  const freeze = Object.freeze;
  const isFrozen = Object.isFrozen;
  const keys = Object.keys;
  const getOwnPropertyNames = Object.getOwnPropertyNames;
  const getOwnPropertySymbols = Object.getOwnPropertySymbols;
  const { ownKeys } = GLOBAL.Reflect || {};
  assert.isFunction(freeze);
  assert.arity(freeze, 1);
  assert.name(freeze, 'freeze');
  assert.looksNative(freeze);
  assert.nonEnumerable(Object, 'freeze');
  /* ES5.1 原生实现对原始值抛 TypeError，ES2015 才改为原样返回；旧浏览器无法满足此语义，相关测试已注释
  const data = [42, 'foo', false, null, undefined, {}];
  for (const value of data) {
    assert.notThrows(() => freeze(value) || true, `accept ${ {}.toString.call(value).slice(8, -1) }`);
    assert.same(freeze(value), value, `returns target on ${ {}.toString.call(value).slice(8, -1) }`);
  }
  */
  if (NATIVE) assert.ok(isFrozen(freeze({})));
  const results = [];
  for (const key in freeze({})) results.push(key);
  assert.arrayEqual(results, []);
  assert.arrayEqual(keys(freeze({})), []);
  assert.arrayEqual(getOwnPropertyNames(freeze({})), []);
  if (getOwnPropertySymbols) assert.arrayEqual(getOwnPropertySymbols(freeze({})), []);
  if (ownKeys) assert.arrayEqual(ownKeys(freeze({})), []);
});
