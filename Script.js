function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const content = document.querySelector(".content");
  if (sidebar.style.left === "-240px") {
    sidebar.style.left = "0";
    content.style.marginLeft = "260px";
  } else {
    sidebar.style.left = "-240px";
    content.style.marginLeft = "20px";
  }
}
