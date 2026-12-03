var ArrayIterator = function ArrayIterator(array, next) {
	this.array = array;
	this.index = 0;
	this.next = next;
};
ArrayIterator.prototype = Object.create(Iterator.prototype);
ArrayIterator.prototype['@@toStringTag'] = 'Array Iterator';
export { ArrayIterator };
