import { Iterator } from "../../Iterator/Iterator";

// URLSearchParams 迭代器基类：保存数据引用、当前索引，以及从一条记录取出当前值的方法
//（entries 取 [键, 值]，keys / values 取键 / 值）
var URLSearchParamsIterator = function URLSearchParamsIterator(data, getValue) {
	this.data = data;
	this.index = 0;
	this.getValue = getValue;
};
URLSearchParamsIterator.prototype = Object.create(Iterator.prototype);
URLSearchParamsIterator.prototype['@@toStringTag'] = 'URLSearchParams Iterator';
URLSearchParamsIterator.prototype.next = function() {
	var done = this.data.length <= this.index, value;
	if(!done) {
		value = this.getValue(this.data[this.index]);
		this.index++;
	}
	return { done: done, value: value };
};
export { URLSearchParamsIterator };
