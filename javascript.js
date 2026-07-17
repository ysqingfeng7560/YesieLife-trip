// 等待DOM加载完毕后执行代码
document.addEventListener('DOMContentLoaded', function () {
  // 获取所有的 .box 元素
  const boxes = document.querySelectorAll('.box');

  // 为每个 .box 添加点击事件监听器
  boxes.forEach(box => {
    box.addEventListener('click', function () {
      // 获取当前点击框的跳转链接（data-href属性）
      const href = box.getAttribute('data-href');
      if (href) {
        // 跳转到对应的链接
        window.location.href = href;
      }
    });
  });
});

// 等待页面完全加载后，隐藏遮罩层
window.onload = function () {
  const overlay = document.getElementById('overlay');
  overlay.style.opacity = '0'; // 渐变消失
  setTimeout(() => {
    overlay.style.display = 'none'; // 隐藏遮罩层
  }, 1000); // 延迟1秒后完全隐藏
};

document.getElementById('xhgmwcqyjng').addEventListener('click', function() {
  window.location.href = 'xhgmwcqyjng.html';
});
document.getElementById('hhl').addEventListener('click', function() {
  window.location.href = 'hhl.html';
});
document.getElementById('qcg').addEventListener('click', function() {
  window.location.href = 'qcg.html';
});
document.getElementById('hbsmsg').addEventListener('click', function() {
  window.location.href = 'hbsmsg.html';
});
document.getElementById('hbsbwg').addEventListener('click', function() {
  window.location.href = 'hbsbug.html';
});
