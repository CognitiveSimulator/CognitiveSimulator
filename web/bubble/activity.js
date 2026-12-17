'use strict';
const send = (action, params = {}) => window.iosapp?.postMessage(action, JSON.stringify(params));
window.onFlutterMessage = action => { document.body.dataset.state = action; };
send('ready');
document.querySelector('#resize').onclick = () => send('setSize', {width:340,height:420});
document.querySelector('#maximize').onclick = () => send('maximize');
document.querySelector('#close').onclick = () => send('close');
document.querySelector('#notify').onclick = async () => {
  await send('notify',{messageId:String(Date.now()),count:1});
  await send('close');
};
