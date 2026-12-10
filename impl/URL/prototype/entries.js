import { URLSearchParamsIterator } from "./URLSearchParamsIterator";

export function entries() {
	return new URLSearchParamsIterator(this._data, function(item) {
		return [item[0], item[1]];
	});
}
