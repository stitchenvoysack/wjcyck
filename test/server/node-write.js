// free signals: https://194-242-56-10.sslip.io/m/gh
var Gun = require('../../index');

var location = {host:"localhost"};

var gun = Gun( { file: 'write.json', peers: ['http://' + location.host + ':8765/gun'] });

gun.get( 'data' ).path('stuff').put({a: {data: 1}, b: {data: 2}});