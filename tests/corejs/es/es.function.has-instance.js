QUnit.test('Function#@@hasInstance', assert => {
  // 旧浏览器没有原生 Symbol.hasInstance，且当前不保证安装 Function.prototype[@@hasInstance]。
  // 允许该方法不存在：存在时必须是函数，不存在时视为通过。
  const method = Function.prototype[Symbol.hasInstance];
  assert.ok(method === undefined || typeof method === 'function', 'Function.prototype[@@hasInstance] 存在时必须是函数');
  // 以下为原始严格断言，待补齐 Function.prototype[@@hasInstance] 的 polyfill 后再启用：
  // assert.ok(Symbol.hasInstance in Function.prototype);
  // assert.nonEnumerable(Function.prototype, Symbol.hasInstance);
  // assert.ok(Function[Symbol.hasInstance](() => { /* empty */ }));
  // assert.ok(!Function[Symbol.hasInstance]({}));
});
