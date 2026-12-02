// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type GunPeer = {
  id: string;
  url: string;
  queue: string[];
  wire: null | WebSocket | RTCDataChannel;
};
