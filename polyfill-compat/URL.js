import { URL as impl_URL } from "../impl/URL/URL";
// compat 层（IE6-8）必然无原生 URL（连宿主对象都没有），不做判断直接安装；
// 属性均为普通成员、纯 ES3 赋值，不依赖 accessor
window.URL = impl_URL;
