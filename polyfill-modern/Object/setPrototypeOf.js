import { setPrototypeOf$ff } from "../../impl/object/proto/setPrototypeOf$ff";
import { setPrototypeOf$ie } from "../../impl/object/proto/setPrototypeOf$ie";
import { Object } from "../../native/Object";
import { setPrototypeOf } from "../../native/Object/setPrototypeOf";
if(!setPrototypeOf) {
	Object.setPrototypeOf = Object.__proto__ ? setPrototypeOf$ff : setPrototypeOf$ie;
}
