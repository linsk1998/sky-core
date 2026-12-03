import { setPrototypeOf$ff } from "../../impl/object/proto/setPrototypeOf$ff";
import { setPrototypeOf$ie } from "../../impl/object/proto/setPrototypeOf$ie";
import { Object } from "../../native/Object";
import { setPrototypeOf } from "../../native/Object/setPrototypeOf";
// modern 覆盖 FF10-30 / Chrome 30-33 / Safari 7-8 / Opera 17-20 / IE9-11：
// 前四类支持 __proto__，IE 无原生 setPrototypeOf 也不支持 __proto__，只能走 $ie
export default setPrototypeOf || (Object.__proto__ ? setPrototypeOf$ff : setPrototypeOf$ie);
