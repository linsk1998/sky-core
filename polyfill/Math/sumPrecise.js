import { Math } from "../../native/Math";
import { checkSumPrecise } from "../../impl/Math/checkSumPrecise";
import { sumPrecise } from "../../impl/Math/sumPrecise";
if(!checkSumPrecise()) {
	Math.sumPrecise = sumPrecise;
}
