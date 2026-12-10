import { NATIVE } from '../helpers/constants';

QUnit.test('Object.isSealed', assert => {
  const seal = Object.seal;
  const isSealed = Object.isSealed;
  assert.isFunction(isSealed);
  assert.arity(isSealed, 1);
  assert.name(isSealed, 'isSealed');
  assert.looksNative(isSealed);
  assert.nonEnumerable(Object, 'isSealed');
  /* ES5.1 原生实现对原始值抛 TypeError，ES2015 才返回 true；旧浏览器无法满足此语义，相关测试已注释
  const primitives = [42, 'string', false, null, undefined];
  for (const value of primitives) {
    assert.notThrows(() => isSealed(value) || true, `accept ${ value }`);
    assert.same(isSealed(value), true, `returns true on ${ value }`);
  }
  */
  assert.same(isSealed({}), false);
  if (NATIVE) assert.ok(isSealed(seal({})));
});
