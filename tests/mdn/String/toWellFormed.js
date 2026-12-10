// 移植自 MDN String.prototype.toWellFormed 示例
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toWellFormed
import { toWellFormed } from "../../../impl/String/prototype/toWellFormed";

QUnit.test('String.prototype.toWellFormed (MDN)', assert => {
	assert.isFunction(toWellFormed);
	assert.arity(toWellFormed, 0);
	assert.name(toWellFormed, 'toWellFormed');

	// MDN：孤立代理项替换为 U+FFFD，合法的代理对保持不变
	assert.same(toWellFormed.call('ab\uD800'), 'ab\uFFFD', 'lone leading surrogate');
	assert.same(toWellFormed.call('ab\uD800c'), 'ab\uFFFDc', 'lone leading surrogate followed by char');
	assert.same(toWellFormed.call('\uDFFFab'), '\uFFFDab', 'lone trailing surrogate');
	assert.same(toWellFormed.call('c\uDFFFab'), 'c\uFFFDab', 'lone trailing surrogate preceded by char');
	assert.same(toWellFormed.call('abc'), 'abc', 'abc');
	assert.same(toWellFormed.call('ab\uD83D\uDCA9c'), 'ab\uD83D\uDCA9c', 'surrogate pair');

	// MDN：按 ToString 处理调用者
	assert.same(toWellFormed.call({
		toString() {
			return 'abc';
		},
	}), 'abc', 'object conversion');
	assert.same(toWellFormed.call(1), '1', 'number conversion');
});
