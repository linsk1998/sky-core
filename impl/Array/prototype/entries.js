import { ArrayIterator } from "./ArrayIterator";

function entriesNext() {
	var value;
	var done = this.array.length <= this.index;
	if(!done) {
		value = [this.index, this.array[this.index]];
		this.index++;
	}
	return {
		done: done, value: value
	};
}
export function entries() {
	return new ArrayIterator(this, entriesNext);
}
