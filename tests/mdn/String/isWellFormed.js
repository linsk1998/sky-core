// 移植自 MDN String.prototype.isWellFormed 示例
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/isWellFormed
import { isWellFormed } from "../../../impl/String/prototype/isWellFormed";

QUnit.test('String.prototype.isWellFormed (MDN)', assert => {
	assert.isFunction(isWellFormed);
	assert.arity(isWellFormed, 0);
	assert.name(isWellFormed, 'isWellFormed');

	// MDN：孤立代理项返回 false，合法的代理对返回 true
	assert.same(isWellFormed.call('ab\uD800'), false, 'lone leading surrogate');
	assert.same(isWellFormed.call('ab\uD800c'), false, 'lone leading surrogate followed by char');
	assert.same(isWellFormed.call('\uDFFFab'), false, 'lone trailing surrogate');
	assert.same(isWellFormed.call('c\uDFFFab'), false, 'lone trailing surrogate preceded by char');
	assert.same(isWellFormed.call('abc'), true, 'abc');
	assert.same(isWellFormed.call('ab\uD83D\uDCA9c'), true, 'surrogate pair');

	// MDN：按 ToString 处理调用者
	assert.same(isWellFormed.call({
		toString() {
			return 'abc';
		},
	}), true, 'object conversion');
});
