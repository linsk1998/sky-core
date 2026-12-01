// 原生 Math.sumPrecise 可用性检查，移植自 core-js es.math.sum-precise 的 FORCED 检测。
// 原生不存在时直接判定为不可用；存在但有下列缺陷时同样判定为不可用：
// 1. WebKit 26.x：单个负数结果多出 1 ulp，[-Number.MAX_VALUE] 甚至返回 -Infinity
//    https://bugs.webkit.org/show_bug.cgi?id=315450
// 2. Chromium：原型被清空的数组没有按不可迭代抛 TypeError
//    https://issues.chromium.org/issues/500536164
// 3. Chromium：迭代器原型只提供 @@iterator、没有 next 时没有抛 TypeError
//    https://issues.chromium.org/issues/572987948
export function checkSumPrecise() {
	var sumPrecise = Math.sumPrecise;
	if(!sumPrecise) return false;
	try {
		if(sumPrecise([-1]) !== -1) return false;
		if(sumPrecise([-Number.MAX_VALUE]) !== -Number.MAX_VALUE) return false;
		if(!Object.setPrototypeOf) return true;
		try {
			sumPrecise(Object.setPrototypeOf([1], {}));
			return false;
		} catch(e) { /* empty */ }
		try {
			var prototype = {};
			prototype[Symbol.iterator] = function() { return this; };
			sumPrecise(Object.setPrototypeOf([1][Symbol.iterator](), prototype));
			return false;
		} catch(e) { /* empty */ }
		return true;
	} catch(e) {
		return false;
	}
}
