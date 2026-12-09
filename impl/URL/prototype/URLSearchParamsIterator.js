import { Iterator } from "../../Iterator/Iterator";

// URLSearchParams 迭代器基类：保存数据引用、当前索引和 next 实现。
var URLSearchParamsIterator = function URLSearchParamsIterator(data, next) {
	this.data = data;
	this.index = 0;
	this.next = next;
};
URLSearchParamsIterator.prototype = Object.create(Iterator.prototype);
URLSearchParamsIterator.prototype['@@toStringTag'] = 'URLSearchParams Iterator';
export { URLSearchParamsIterator };
