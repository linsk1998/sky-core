import { URLSearchParamsIterator } from "./URLSearchParamsIterator";

function valuesNext() {
	var value;
	var done = this.data.length <= this.index;
	if(!done) {
		value = this.data[this.index][1];
		this.index++;
	}
	return { done: done, value: value };
}
export function values() {
	return new URLSearchParamsIterator(this._data, valuesNext);
}
