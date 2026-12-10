import { URLSearchParamsIterator } from "./URLSearchParamsIterator";

export function values() {
	return new URLSearchParamsIterator(this._data, function(item) {
		return item[1];
	});
}
