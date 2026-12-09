import { URLSearchParamsIterator } from "./URLSearchParamsIterator";

function keysNext() {
	var value;
	var done = this.data.length <= this.index;
	if(!done) {
		value = this.data[this.index][0];
		this.index++;
	}
	return { done: done, value: value };
}
export function keys() {
	return new URLSearchParamsIterator(this._data, keysNext);
}
