// 首次绘制前恢复偏好，浏览器禁用存储时沿用默认深色。
try {
  if (localStorage.getItem("theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {
  // 隐私模式可能阻止读取。
}
