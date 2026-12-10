import { isFunction } from "../../utils/isFunction";

export function promiseTry(callback) {
	var C = this;
	var args = new Array(arguments.length > 1 ? arguments.length - 1 : 0);
	for(var i = 0; i < args.length; i++) {
		args[i] = arguments[i + 1];
	}
	var result, error, failed = false;
	try {
		result = callback.apply(undefined, args);
	} catch(e) {
		failed = true;
		error = e;
	}
	if(failed) {
		var rejected = newPromiseCapability(C);
		rejected.reject(error);
		return rejected.promise;
	}
	return promiseResolve(C, result);
}

function promiseResolve(C, value) {
	if(isFunction(C) && value instanceof C && value.constructor === C) {
		return value;
	}
	var capability = newPromiseCapability(C);
	capability.resolve(value);
	return capability.promise;
}

function newPromiseCapability(C) {
	var resolve, reject;
	var promise = new C(function(res, rej) {
		if(resolve !== undefined || reject !== undefined) {
			throw new TypeError("Promise executor has already been invoked");
		}
		resolve = res;
		reject = rej;
	});
	if(!isFunction(resolve) || !isFunction(reject)) {
		throw new TypeError("Promise constructor cannot be used to create a promise capability");
	}
	return {
		promise: promise,
		resolve: resolve,
		reject: reject
	};
}
