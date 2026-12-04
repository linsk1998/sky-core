import { URL } from "../native/URL";
import { URL as impl_URL } from "../impl/URL/URL";
import { checkUrlConstructor } from "../impl/URL/checkUrlConstructor";
import { fix_URL } from "../impl/URL/fix_URL";
if(!URL) {
	window.URL = impl_URL;
} else {
	var usable = checkUrlConstructor(URL, impl_URL);
	if(usable !== URL) {
		window.URL = usable;
	} else {
		fix_URL(URL);
	}
}
