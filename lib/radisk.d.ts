// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IRadix } from './radix';

import {} from './radisk'
declare module './radisk' {
  export const Radisk: IRadisk;
  export interface IRadisk {
    Radix: IRadix;
  }
}

declare global {
  interface Window {
    Radisk: IRadisk;
  }
}
