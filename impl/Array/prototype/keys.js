import { ArrayIterator } from "./ArrayIterator";

function keysNext() {
	var value;
	var done = this.array.length <= this.index;
	if(!done) {
		value = this.index;
		this.index++;
	}
	return {
		done: done, value: value
	};
}
export function keys() {
	return new ArrayIterator(this, keysNext);
}
