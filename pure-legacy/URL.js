import { URL } from "../native/URL";
import { URL as impl_URL } from "../impl/URL/URL";
// 同 polyfill-legacy：legacy 层必然无可用原生构造器，仅转移静态方法
if(URL) {
	impl_URL.createObjectURL = URL.createObjectURL;
	impl_URL.revokeObjectURL = URL.revokeObjectURL;
}
export default impl_URL;
