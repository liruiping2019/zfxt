
 export function timeShift(){
 	let y = date.getFullYear();
 	let m = date.getMonth() + 1;
 	m = m < 10 ? ('0' + m) : m;
 	let d = date.getDate();
 	d = d < 10 ? ('0' + d) : d;
 	let h = date.getHours();
 	h = h < 10 ? ('0' + h) : h;
 	let minute = date.getMinutes();
 	minute = minute < 10 ? ('0' + minute) : minute;
 	let des = date.getSeconds();
 	des = des < 10 ? ('0' + des) : des;
 	return y + '-' + m + '-' + d + ' ' + h + ':' + minute ;
 }