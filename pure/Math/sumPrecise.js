
import { checkSumPrecise } from "../../impl/Math/checkSumPrecise";
import { sumPrecise as impl } from "../../impl/Math/sumPrecise";
export default checkSumPrecise() ? Math.sumPrecise : impl;
