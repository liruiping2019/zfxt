
const goPage = function(url,data){
	url += (url.indexOf('?') < 0 ? '?' : '&') + param(data)
	
	uni.navigateTo({  
		url
	}) 
}
 
function param(data) {
  let url = ''
  for (var k in data) {
    let value
	if(typeof data[k]=='object'){
		value=JSON.stringify(data[k])
	}else{
		value = data[k] !== undefined ? data[k] : ''
	}
	url += '&' + k + '=' + encodeURIComponent(value)
  }
  return url ? url.substring(1) : ''
}
 
export default goPage