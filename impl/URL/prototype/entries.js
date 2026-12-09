import { URLSearchParamsIterator } from "./URLSearchParamsIterator";

function entriesNext() {
	var value;
	var done = this.data.length <= this.index;
	if(!done) {
		var item = this.data[this.index];
		value = [item[0], item[1]];
		this.index++;
	}
	return { done: done, value: value };
}
export function entries() {
	return new URLSearchParamsIterator(this._data, entriesNext);
}
