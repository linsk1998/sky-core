import { ProxyArray } from "../impl/Proxy/ProxyArray";

export default function _instanceof(o, Class) {
	if(Class === Array && o instanceof ProxyArray) {
		return true;
	}
	if(null != Class && Class[Symbol.hasInstance]) {
		return !!Class[Symbol.hasInstance](o);
	}
	if(typeof o !== "object") {
		return false;
	}
	return __instanceof(o, Class);
}

function __instanceof(o, Class) {
	if(!o) {
		return false;
	}
	if(o instanceof Class) {
		return true;
	}
	if(o instanceof Object) {
		return false;
	}
	var __proto__ = o.__proto__;
	return __instanceof(__proto__, Class);
}
