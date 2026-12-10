import Promise from "sky-core/pure/Promise";
import { defineProperty } from "../../native/Object/defineProperty";
import { promiseTry } from "../../impl/Promise/try";

if(!Promise.try) {
	if(defineProperty) {
		defineProperty(Promise, 'try', {
			configurable: true,
			writable: true,
			enumerable: false,
			value: promiseTry
		});
	} else {
		Promise.try = promiseTry;
	}
}
