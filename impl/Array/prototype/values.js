import { ArrayIterator } from "./ArrayIterator";

function valuesNext() {
	var value;
	var done = this.array.length <= this.index;
	if(!done) {
		value = this.array[this.index];
		this.index++;
	}
	return {
		done: done, value: value
	};
}
export function values() {
	return new ArrayIterator(this, valuesNext);
}
