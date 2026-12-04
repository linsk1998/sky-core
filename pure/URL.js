import { URL } from "../native/URL";
import { URL as impl_URL } from "../impl/URL/URL";
import { checkUrlConstructor } from "../impl/URL/checkUrlConstructor";
import { fix_URL } from "../impl/URL/fix_URL";
export default (function() {
	if(!URL) {
		return impl_URL;
	}
	var usable = checkUrlConstructor(URL, impl_URL);
	if(usable !== URL) {
		return usable;
	}
	fix_URL(URL);
	return URL;
})();
