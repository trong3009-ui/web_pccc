<template>
  <div class="home">
    <!-- 1. Banner / slider -->
    <section class="hero">
      <div class="hero-caption">
        <h2>DOLPHIN PCCC</h2>
        <p>[Khẩu hiệu công ty]</p>
        <RouterLink to="/san-pham" class="hero-btn">Sản phẩm &raquo;</RouterLink>
      </div>
      <div class="hero-dots"><span></span><span class="on"></span><span></span></div>
    </section>

    <!-- 2. Giới thiệu -->
    <section class="section">
      <div class="wrap intro">
        <div class="intro-img">
          <div class="badge"><div><b>10+</b>Năm kinh nghiệm</div></div>
        </div>
        <div>
          <h2 class="block-title" style="text-align:left">Về DOLPHIN PCCC</h2>
          <div class="tabs">
            <button type="button" class="on">Về chúng tôi</button>
            <button type="button">Tầm nhìn</button>
            <button type="button">Sứ mệnh</button>
          </div>
          <p>[Nội dung giới thiệu công ty]</p>
        </div>
      </div>
    </section>

    <!-- 3. 13 nhóm sản phẩm -->
    <section class="section alt">
      <div class="wrap">
        <h2 class="block-title">13 nhóm ngành hàng PCCC</h2>
        <div class="grid-4">
          <div class="cell">Nhóm 1</div><div class="cell">Nhóm 2</div><div class="cell">Nhóm 3</div><div class="cell">Nhóm 4</div>
        </div>
      </div>
    </section>

    <!-- 4. Dự án / Tin tức -->
    <section class="section">
      <div class="wrap">
        <h2 class="block-title">Dự án &amp; Kiến thức PCCC</h2>
        <div class="grid-3">
          <div class="cell">Bài viết 1</div><div class="cell">Bài viết 2</div><div class="cell">Bài viết 3</div>
        </div>
      </div>
    </section>

    <!-- 5. Liên hệ -->
    <section class="section alt">
      <div class="wrap">
        <h2 class="block-title">Đặt lịch hẹn tư vấn</h2>
        <div class="cell">Form liên hệ · Bản đồ · Thông tin công ty</div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@import '../../css/views/Home.css';
</style>
