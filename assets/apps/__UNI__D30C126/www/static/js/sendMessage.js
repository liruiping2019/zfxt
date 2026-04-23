// const jyJPush = uni.requireNativePlugin('JY-JPush');
function writeLogTxt(newText) { 
  // jyJPush.android_addLocalNotification({
  // 	builderId:"1", // builderId 编号，自己定义，如果不管，可以全部传递1
  // 	content: newText,
  // 	title: "成都智慧执法平台",
  // 	notificationId: "1", // 消息ID，需要为数字，后续可以通过这个取消,
  // 	year: "2019", // 预约发送的时间，若小于当前时间，则立即发送；若大于当前时间，则预约时间，时间到了就发送；但是APP需要在前台
  // 	month: "12",
  // 	day: "02",
  // 	hour: "21",
  // 	minute: "20",
  // 	second: "21"
  // 	},result=> {
  // 	uni.showToast({  
		// icon:'none',
		// title: JSON.stringify(result)
  // 	})  
  // });
}
export default {
    writeLogTxt
}