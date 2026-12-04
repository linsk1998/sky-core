import { URL } from "../native/URL";
import { URL as impl_URL } from "../impl/URL/URL";
// legacy 层没有浏览器有可用的原生 URL 构造器（FF<10 / Opera(Presto) 无全局；
// Chrome<30 与 Safari≤6 的 webkitURL 是仅含静态方法的宿主对象；Safari 6.1
// 构造器残缺）——不做残缺检测，必然整体安装 impl，仅转移静态方法
if(URL) {
	impl_URL.createObjectURL = URL.createObjectURL;
	impl_URL.revokeObjectURL = URL.revokeObjectURL;
}
window.URL = impl_URL;
