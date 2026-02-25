function initializeTopbar() {

  const notificationBtn = document.getElementById("notificationBtn");
  const profileBtn = document.getElementById("profileBtn");
  const notificationDropdown = document.getElementById("notificationDropdown");
  const profileDropdown = document.getElementById("profileDropdown");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.querySelector(".sidebar");

  if (!notificationBtn || !profileBtn) return;

  // ===== Hamburger Toggle =====
  menuToggle?.addEventListener("click", function (e) {
    e.stopPropagation();
    sidebar?.classList.toggle("active");
  });

  // ===== Notification Click =====
  notificationBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    notificationDropdown.classList.toggle("show");
    profileDropdown.classList.remove("show");
  });

  // ===== Profile Click =====
  profileBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    profileDropdown.classList.toggle("show");
    notificationDropdown.classList.remove("show");
  });

  // ===== Click Outside =====
  document.addEventListener("click", function (e) {

    // Close dropdowns
    notificationDropdown.classList.remove("show");
    profileDropdown.classList.remove("show");

    // Close sidebar on mobile
    if (
      window.innerWidth <= 768 &&
      sidebar?.classList.contains("active") &&
      !e.target.closest(".sidebar")
    ) {
      sidebar.classList.remove("active");
    }

  });

}
