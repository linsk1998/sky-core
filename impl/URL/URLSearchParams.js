import iterator from "sky-core/pure/Symbol/iterator";
import { formDecode } from "../../utils/formDecode";
import { formEncode } from "../../utils/formEncode";

var hasOwnProperty = Object.prototype.hasOwnProperty;
var toString = Object.prototype.toString;

function isObject(value) {
	return value !== null && (typeof value === "object" || typeof value === "function");
}

// 取 sequence 元素的两个成员（数组或可迭代对象），长度不为 2 时抛错
function readPair(pair) {
	if(!isObject(pair)) throw new TypeError("URLSearchParams: each entry must be an object");
	var seq, step, it, values = [];
	seq = pair[iterator];
	if(typeof seq === "function") {
		it = seq.call(pair);
		while(!(step = it.next()).done) {
			if(values.length >= 2) throw new TypeError("URLSearchParams: each entry must have exactly 2 values");
			values.push(step.value);
		}
	} else if(typeof pair.length === "number") {
		if(pair.length !== 2) throw new TypeError("URLSearchParams: each entry must have exactly 2 values");
		values.push(pair[0], pair[1]);
	} else {
		throw new TypeError("URLSearchParams: each entry must be an object");
	}
	if(values.length !== 2) throw new TypeError("URLSearchParams: each entry must have exactly 2 values");
	return [String(values[0]), String(values[1])];
}

function URLSearchParams() {
	if(!(this instanceof URLSearchParams)) throw new TypeError("Constructor URLSearchParams requires 'new'");
	var data = this._data = [];
	this.size = 0;
	var init = arguments[0];
	if(init === undefined || init === null) return;
	if(init instanceof URLSearchParams) {
		for(var i = 0; i < init._data.length; i++) data.push([init._data[i][0], init._data[i][1]]);
	} else if(typeof init === "string" || toString.call(init) === "[object String]") {
		if(init.charAt(0) === "?") init = init.substring(1);
		if(init) {
			var pairs = init.split("&"), pair, eq;
			for(i = 0; i < pairs.length; i++) {
				pair = pairs[i];
				if(!pair) continue;
				eq = pair.indexOf("=");
				if(eq < 0) {
					data.push([formDecode(pair), ""]);
				} else {
					data.push([formDecode(pair.substring(0, eq)), formDecode(pair.substring(eq + 1))]);
				}
			}
		}
	} else if(isObject(init)) {
		var seq = init[iterator];
		if(typeof seq === "function") {
			var it = seq.call(init), step;
			while(!(step = it.next()).done) data.push(readPair(step.value));
		} else if(typeof init.length === "number") {
			for(i = 0; i < init.length; i++) data.push(readPair(init[i]));
		} else {
			for(var key in init) if(hasOwnProperty.call(init, key)) data.push([key, String(init[key])]);
		}
	}
	this.size = data.length;
};
URLSearchParams.prototype.append = function append(key, value) {
	if(arguments.length < 2) throw new TypeError("URLSearchParams.append: 2 arguments required");
	this._data.push([String(key), String(value)]);
	this.size++;
};
URLSearchParams.prototype.get = function get(key) {
	if(arguments.length < 1) throw new TypeError("URLSearchParams.get: 1 argument required");
	key = String(key);
	var data = this._data;
	for(var i = 0; i < data.length; i++) {
		if(data[i][0] === key) return data[i][1];
	}
	return null;
};
URLSearchParams.prototype.getAll = function getAll(key) {
	if(arguments.length < 1) throw new TypeError("URLSearchParams.getAll: 1 argument required");
	key = String(key);
	var data = this._data, result = [];
	for(var i = 0; i < data.length; i++) {
		if(data[i][0] === key) result.push(data[i][1]);
	}
	return result;
};
URLSearchParams.prototype.set = function set(key, value) {
	if(arguments.length < 2) throw new TypeError("URLSearchParams.set: 2 arguments required");
	key = String(key);
	value = String(value);
	var data = this._data, found = -1, i;
	for(i = 0; i < data.length; i++) {
		if(data[i][0] === key) {
			if(found < 0) {
				found = i;
				data[i][1] = value;
			} else {
				data.splice(i, 1);
				i--;
			}
		}
	}
	if(found < 0) data.push([key, value]);
	this.size = data.length;
};
URLSearchParams.prototype.delete = function(key) {
	if(arguments.length < 1) throw new TypeError("URLSearchParams.delete: 1 argument required");
	key = String(key);
	// 第二参 value 可选（Chrome 117 / Firefox 115 / Safari 17 起的按值删除）：
	// 传入时只删 name/value 都匹配的项，否则删 name 匹配的全部项
	var data = this._data, i = data.length, hasValue = arguments.length > 1, value;
	if(hasValue) value = String(arguments[1]);
	while(i-- > 0) {
		if(data[i][0] === key && (!hasValue || data[i][1] === value)) data.splice(i, 1);
	}
	this.size = data.length;
};
URLSearchParams.prototype.has = function has(key) {
	if(arguments.length < 1) throw new TypeError("URLSearchParams.has: 1 argument required");
	key = String(key);
	var data = this._data;
	for(var i = 0; i < data.length; i++) {
		if(data[i][0] === key) return true;
	}
	return false;
};
URLSearchParams.prototype.toString = function toString() {
	var data = this._data, result = [], i, item;
	for(i = 0; i < data.length; i++) {
		item = data[i];
		result.push(formEncode(item[0]) + "=" + formEncode(item[1]));
	}
	return result.join("&");
};
URLSearchParams.prototype.sort = function sort() {
	var data = this._data, items = [], i, len = data.length;
	for(i = 0; i < len; i++) items.push([data[i][0], data[i][1], i]);
	// 稳定排序：键相同的保持原始顺序
	items.sort(function(a, b) {
		if(a[0] < b[0]) return -1;
		if(a[0] > b[0]) return 1;
		return a[2] - b[2];
	});
	for(i = 0; i < len; i++) data[i] = [items[i][0], items[i][1]];
};
URLSearchParams.prototype.forEach = function forEach(callback) {
	if(typeof callback !== "function") throw new TypeError("URLSearchParams.forEach: callback is not a function");
	var thisArg = arguments[1], data = this._data, i = 0, item;
	// 边遍历边取当前数组，删除元素后索引随之前移
	while(i < data.length) {
		item = data[i];
		callback.call(thisArg, item[1], item[0], this);
		i++;
	}
};

export { URLSearchParams };
