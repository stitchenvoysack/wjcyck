// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {} from './radix'
declare module './radix' {
  export const Radix: IRadix;
  export interface IRadix {}
}

declare global {
  interface Window {
    Radix: IRadix;
  }
}
