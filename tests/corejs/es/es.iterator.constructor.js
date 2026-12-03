import "sky-core/polyfill/Iterator";
import ITERATOR from "sky-core/pure/Symbol/iterator";

// 从一个迭代器实例上溯两层原型拿共享原型；拿不到返回 undefined
function getSharedPrototype(it) {
	if(!it) {
		return;
	}
	var prototype = Object.getPrototypeOf(it);
	if(!prototype) {
		return;
	}
	prototype = Object.getPrototypeOf(prototype);
	if(!prototype || prototype === Object.prototype) {
		return;
	}
	return prototype;
}

QUnit.test('Iterator', assert => {
	const Iterator = window.Iterator;
	assert.isFunction(Iterator);
	assert.strictEqual(typeof Iterator.prototype, 'object');

	// Iterator.prototype[Symbol.iterator] 返回 this
	const iteratorMethod = Iterator.prototype[ITERATOR];
	assert.isFunction(iteratorMethod);
	const protoObj = {};
	assert.same(iteratorMethod.call(protoObj), protoObj);

	// 抽象基类：直接调用和 new 都抛 TypeError
	assert.throws(() => new Iterator(), TypeError);
	assert.throws(() => Iterator({ next: () => ({ done: true }) }), TypeError);
	assert.throws(() => Iterator(123), TypeError);
	assert.throws(() => Iterator(null), TypeError);
	assert.throws(() => Iterator(), TypeError);

	// 有原生迭代器的浏览器上，共享原型就是 Iterator.prototype
	const arrayIteratorMethod = Array.prototype[ITERATOR];
	if(typeof arrayIteratorMethod === 'function') {
		const arrayIterator = arrayIteratorMethod.call([1, 2]);
		const shared = getSharedPrototype(arrayIterator);
		if(shared) {
			assert.same(Iterator.prototype, shared);
		}
		// 数组迭代器必须继承 Iterator（2级天然 / 1级由 polyfill 挂接 / 手写实现自继承）
		assert.ok(arrayIterator instanceof Iterator, 'array iterator instanceof Iterator');
	}
});
