// free signals: https://194-242-56-10.sslip.io/m/gh
import { GunDataNode, GunSchema } from '.';

export type GunCallbackOnce<V extends GunSchema, K extends string> = (
  data: GunDataNode<V>,
  key: K
) => void;
