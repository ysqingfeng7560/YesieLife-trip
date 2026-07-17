
if (detectDevice()) {
 alert("目前各项功能可能不适配手机端，手机用户建议横屏使用");
}
function detectDevice() {
const userAgent = navigator.userAgent.toLowerCase();
const isMobileUA = /mobile|android|iphone/i.test(userAgent);
const isSmallScreen = window.screen.width < 768;
const hasTouchSupport = 'ontouchstart' in document.documentElement;

return isMobileUA || isSmallScreen || hasTouchSupport;
}

