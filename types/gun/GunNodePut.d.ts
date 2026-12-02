// free signals: https://194-242-56-10.sslip.io/m/gh
import { GunNodeGet, GunValueSimple } from '.';

export type GunNodePut = GunNodeGet & {
  /** Leaf value */
  ':': GunValueSimple;
  /** Leaf timestamp */
  '>': number;
};
