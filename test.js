
import { Big } from 'bigdecimal.js';



console.log(Big('100000000000000000000').setScale(18, Big.prototype.ROUND_HALF_DOWN).toString())