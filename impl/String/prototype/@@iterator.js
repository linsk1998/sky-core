function StringIterator(string) {
	this.string = string;
	this.index = 0;
}
StringIterator.prototype = Object.create(Iterator.prototype);
StringIterator.prototype.next = function() {
	var value;
	var done = this.index >= this.string.length;
	if(!done) {
		value = this.string.charAt(this.index);
		var first = value.charCodeAt(0);
		if( // 检查是否开始 surrogate pair
			first >= 0xD800 && first <= 0xDBFF && // high surrogate
			this.string.length > this.index + 1 // 下一个编码单元
		) {
			var second = this.string.charCodeAt(this.index + 1);
			if(second >= 0xDC00 && second <= 0xDFFF) { // low surrogate
				value = this.string.substr(this.index, 2);
				this.index++;
			}
		}
		this.index++;
	}
	return {
		value: value,
		done: done
	};
};
StringIterator.prototype['@@toStringTag'] = 'String Iterator';

export function iterator() {
	return new StringIterator(this);
}
