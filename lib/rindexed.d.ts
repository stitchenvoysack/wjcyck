// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import {} from './rindexed'
declare module './rindexed' {
  export const Store: IRindexedDB;
  export interface IRindexedDB {
    indexedDB: IRindexedDB;
    window: Window;
  }
}

declare global {
  interface Window {
    RindexedDB: IRindexedDB;
  }
}
