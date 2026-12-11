<template>
  <div class="sidebar">
    <div class="sidebar-navy"></div>

    <div class="wrap sidebar-in">
      <!-- Logo: thay chữ giữ chỗ bằng <img src="..." alt="Logo"> -->
      <RouterLink to="/" class="sidebar-logo">
        <span class="logo-placeholder">LOGO</span>
      </RouterLink>

      <nav class="sidebar-nav">
        <ul class="menu">
          <li><RouterLink to="/" active-class="" exact-active-class="on">Trang chủ</RouterLink></li>

          <li>
            <RouterLink to="/gioi-thieu" active-class="on">Giới thiệu <i class="fa-solid fa-chevron-down"></i></RouterLink>
            <div class="sub">
              <RouterLink to="/gioi-thieu" active-class="on">Về DOLPHIN</RouterLink>
              <RouterLink to="/nang-luc" active-class="on">Năng lực cung ứng</RouterLink>
            </div>
          </li>

          <li>
            <RouterLink to="/san-pham" active-class="on">Sản phẩm <i class="fa-solid fa-chevron-down"></i></RouterLink>
            <div class="sub sub-wide">
              <RouterLink to="/san-pham/binh-chua-chay" active-class="on">Bình chữa cháy</RouterLink>
              <RouterLink to="/san-pham/thiet-bi-chua-chay" active-class="on">Thiết bị chữa cháy</RouterLink>
              <RouterLink to="/san-pham/sprinkler" active-class="on">Hệ thống Sprinkler</RouterLink>
              <RouterLink to="/san-pham/lang-phun" active-class="on">Lăng phun chữa cháy</RouterLink>
              <RouterLink to="/san-pham/voi-chua-chay" active-class="on">Vòi chữa cháy</RouterLink>
              <RouterLink to="/san-pham/tru-nuoc" active-class="on">Trụ nước chữa cháy</RouterLink>
              <RouterLink to="/san-pham/van-hong-nuoc" active-class="on">Van và họng nước PCCC</RouterLink>
              <RouterLink to="/san-pham/may-bom" active-class="on">Máy bơm chữa cháy</RouterLink>
              <RouterLink to="/san-pham/chua-chay-bot" active-class="on">Hệ thống chữa cháy bọt</RouterLink>
              <RouterLink to="/san-pham/chua-chay-khi" active-class="on">Hệ thống chữa cháy khí</RouterLink>
              <RouterLink to="/san-pham/tu-thiet-bi" active-class="on">Tủ và thiết bị PCCC</RouterLink>
              <RouterLink to="/san-pham/thoat-hiem" active-class="on">Thiết bị thoát hiểm</RouterLink>
              <RouterLink to="/san-pham/vat-tu-phu-kien" active-class="on">Vật tư và phụ kiện PCCC</RouterLink>
            </div>
          </li>

          <li>
            <RouterLink to="/du-an" active-class="on">Dự án <i class="fa-solid fa-chevron-down"></i></RouterLink>
            <div class="sub">
              <RouterLink to="/du-an" active-class="on">Dự án đã thực hiện</RouterLink>
              <RouterLink to="/ho-so-chao-gia" active-class="on">Hồ sơ chào giá</RouterLink>
            </div>
          </li>

          <li>
            <RouterLink to="/dai-ly" active-class="on">Đại lý <i class="fa-solid fa-chevron-down"></i></RouterLink>
            <div class="sub">
              <RouterLink to="/dai-ly" active-class="on">Chính sách</RouterLink>
              <RouterLink to="/dang-ky-hop-tac" active-class="on">Đăng ký hợp tác</RouterLink>
            </div>
          </li>

          <li>
            <RouterLink to="/kien-thuc" active-class="on">Kiến thức PCCC <i class="fa-solid fa-chevron-down"></i></RouterLink>
            <div class="sub">
              <RouterLink to="/huong-dan" active-class="on">Hướng dẫn</RouterLink>
              <RouterLink to="/tin-tuc" active-class="on">Tin tức</RouterLink>
              <RouterLink to="/tu-van-ky-thuat" active-class="on">Tư vấn kỹ thuật</RouterLink>
            </div>
          </li>

          <li><RouterLink to="/lien-he" active-class="on">Liên hệ</RouterLink></li>
        </ul>
      </nav>

      <button class="search" type="button" aria-label="Tìm kiếm"><i class="fa-solid fa-magnifying-glass"></i></button>
    </div>
  </div>
</template>

<style scoped>
@import '../../css/layouts/TheSidebar.css';
</style>
