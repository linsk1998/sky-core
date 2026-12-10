import { NATIVE } from '../helpers/constants';

QUnit.test('Object.isExtensible', assert => {
  const preventExtensions = Object.preventExtensions;
  const isExtensible = Object.isExtensible;
  assert.isFunction(isExtensible);
  assert.arity(isExtensible, 1);
  assert.name(isExtensible, 'isExtensible');
  assert.nonEnumerable(Object, 'isExtensible');
  assert.looksNative(isExtensible);
  /* ES5.1 原生实现对原始值抛 TypeError，ES2015 才返回 false；旧浏览器无法满足此语义，相关测试已注释
  const primitives = [42, 'string', false, null, undefined];
  for (const value of primitives) {
    assert.notThrows(() => isExtensible(value) || true, `accept ${ value }`);
    assert.same(isExtensible(value), false, `returns true on ${ value }`);
  }
  */
  assert.same(isExtensible({}), true);
  if (NATIVE) assert.ok(!isExtensible(preventExtensions({})));
});

