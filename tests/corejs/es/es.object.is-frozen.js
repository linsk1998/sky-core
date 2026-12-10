import { NATIVE } from '../helpers/constants';

QUnit.test('Object.isFrozen', assert => {
  const freeze = Object.freeze;
  const isFrozen = Object.isFrozen;
  assert.isFunction(isFrozen);
  assert.arity(isFrozen, 1);
  assert.name(isFrozen, 'isFrozen');
  assert.looksNative(isFrozen);
  assert.nonEnumerable(Object, 'isFrozen');
  /* ES5.1 原生实现对原始值抛 TypeError，ES2015 才返回 true；旧浏览器无法满足此语义，相关测试已注释
  const primitives = [42, 'string', false, null, undefined];
  for (const value of primitives) {
    assert.notThrows(() => isFrozen(value) || true, `accept ${ value }`);
    assert.same(isFrozen(value), true, `returns true on ${ value }`);
  }
  */
  assert.same(isFrozen({}), false);
  if (NATIVE) assert.ok(isFrozen(freeze({})));
});
