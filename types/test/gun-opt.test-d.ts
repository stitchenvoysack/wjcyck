// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import Gun from '../..';

new Gun().opt({
  uuid: function () {
    return Math.floor(Math.random() * 4294967296).toString();
  },
});
