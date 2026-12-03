import isNaN from "sky-core/pure/Number/isNaN";
import { enumIterableHelper } from "../Iterator/enumIterableHelper";

export function create_Map() {
	function Map() {
		var arr = arguments[0];
		this.size = 0;
		this.head = null;
		this.tail = null;
		if(arr) {
			var _iterator = enumIterableHelper(arr), _step, item;
			if(!_iterator) throw new TypeError(typeof arr + " " + arr + " is not iterable.");
			try {
				for(_iterator.s(); !(_step = _iterator.n()).done;) {
					item = _step.value;
					this.set(item[0], item[1]);
				}
			} catch(err) {
				_iterator.e(err);
			} finally {
				_iterator.f();
			}
		}
	}
	Map.prototype.has = has;
	Map.prototype.get = get;
	Map.prototype.set = set;
	Map.prototype.delete = remove;
	Map.prototype.clear = clear;
	Map.prototype.forEach = forEach;
	Map.prototype.entries = entries;
	Map.prototype.keys = keys;
	Map.prototype.values = values;
	Map.prototype['@@iterator'] = entries;
	return Map;
};
export function has(key) {
	if(this.size === 0) {
		return false;
	}
	var item = this.head;
	while(item) {
		if(item.key === key || isNaN(key) && isNaN(item.key)) {
			return true;
		}
		item = item.next;
	}
	return false;
};
export function get(key) {
	if(this.size === 0) {
		return undefined;
	}
	var item = this.head;
	while(item) {
		if(item.key === key || isNaN(key) && isNaN(item.key)) {
			return item.value;
		}
		item = item.next;
	}
	return undefined;
};
export function set(key, value) {
	if(key === 0) {
		//-0 -> 0
		key = 0;
	}
	if(this.size === 0) {
		this.head = this.tail = {
			key: key,
			value: value,
			prev: null,
			next: null,
			exist: true
		};
		this.size = 1;
		return this;
	}
	var item = this.head;
	while(item) {
		if(item.key === key || isNaN(key) && isNaN(item.key)) {
			item.value = value;
			return this;
		}
		item = item.next;
	}
	var tail = this.tail;
	var newTail = {
		key: key,
		value: value,
		prev: tail,
		next: null,
		exist: true
	};
	tail.next = newTail;
	this.tail = newTail;
	this.size++;
	return this;
};
export function remove(key) {
	if(this.size === 0) {
		return false;
	}
	var item = this.head;
	while(item) {
		if(item.key === key || isNaN(key) && isNaN(item.key)) {
			var prev = item.prev;
			var next = item.next;
			if(prev) {
				prev.next = next;
			} else {
				this.head = next;
			}
			if(next) {
				next.prev = prev;
			} else {
				this.tail = prev;
			}
			item.exist = false;
			this.size--;
			return true;
		}
		item = item.next;
	}
	return false;
};
export function clear() {
	this.size = 0;
	this.head = null;
	this.tail = null;
};
export function forEach(callbackfn) {
	var thisArg = arguments[1];
	var item = this.head;
	while(item) {
		callbackfn.call(thisArg, item.value, item.key, this);
		var next = item.next;
		if(item.exist || next && next.exist) {
			item = next;
		} else {
			while(true) {
				item = item.prev;
				if(item) {
					if(item.exist) {
						item = item.next;
						break;
					}
				} else {
					item = this.head;
					break;
				}
			}
		}
	}
};

function MapIterator(that, getValue) {
	this.that = that;
	this.getValue = getValue;
	this.current = null;
	this.done = false;
}
MapIterator.prototype = Object.create(Iterator.prototype);
MapIterator.prototype.next = function() {
	var value;
	if(this.done) {
		return { done: true, value: undefined };
	}
	if(!this.current) {
		this.current = this.that.head;
	} else {
		var next = this.current.next;
		if(this.current.exist || next && next.exist) {
			this.current = next;
		} else {
			while(true) {
				this.current = this.current.prev;
				if(this.current) {
					if(this.current.exist) {
						this.current = this.current.next;
						break;
					}
				} else {
					this.current = this.that.head;
					break;
				}
			}
		}
	}
	if(this.current) {
		this.done = false;
		value = this.getValue(this.current);
	} else {
		this.done = true;
	}
	return { done: this.done, value: value };
};
MapIterator.prototype['@@toStringTag'] = 'Map Iterator';

function getKeyValue(item) {
	return [item.key, item.value];
}
export function entries() {
	return new MapIterator(this, getKeyValue);
};
function getKey(item) {
	return item.key;
}
export function keys() {
	return new MapIterator(this, getKey);
};
function getValue(item) {
	return item.value;
}
export function values() {
	return new MapIterator(this, getValue);
};
