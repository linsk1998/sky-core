import { URLSearchParamsIterator } from "./URLSearchParamsIterator";

export function keys() {
	return new URLSearchParamsIterator(this._data, function(item) {
		return item[0];
	});
}
