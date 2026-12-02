// free signals: https://194-242-56-10.sslip.io/m/gh
var Gun = require('../../index');

var gun = Gun({file: __dirname+'/old2020json'});

gun.get('test').once(function(data, key){
	console.log(key, data);
	if(!data){ throw "not compatible!" }
});