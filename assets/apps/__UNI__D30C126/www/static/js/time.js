 export function currentTime(obj){
 	let myDate = obj || new Date();
	// let changeDate = new Date(myDate).Format("yyyy-MM-dd hh:mm:ss");
	let changeDate = isTime(myDate)
 	return changeDate
 }
 export function inquestTime(){
 	let myDate=  new Date(new Date().getTime() + 10 * 60 * 1000)
	let changeDate =isTime(myDate)
	// let myDate=  new Date(new Date().getTime() + 10 * 60 * 1000)
	// let changeDate = new Date(myDate).Format(
	// 	  "yyyy-MM-dd hh:mm:ss"
	// 	);
    return changeDate
 }
 
function isTime(date) {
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