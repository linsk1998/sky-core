import { ProxyArray } from "../impl/Proxy/ProxyArray";

export default function _instanceof(o, Class) {
	if(Class === Array && o instanceof ProxyArray) {
		return true;
	}
	if(null != Class && Class[Symbol.hasInstance]) {
		return !!Class[Symbol.hasInstance](o);
	}
	return o instanceof Class;
}
