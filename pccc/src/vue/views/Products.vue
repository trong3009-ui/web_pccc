<template>
  <section class="page">
    <div class="wrap">
      <h1>Sản phẩm</h1>
      <p class="lead">13 nhóm ngành hàng PCCC</p>

      <div class="grid">
        <RouterLink to="/san-pham/binh-chua-chay" class="cell"><b>Bình chữa cháy</b><span>Bình bột, CO2, gốc nước, inox, xe đẩy</span></RouterLink>
        <RouterLink to="/san-pham/thiet-bi-chua-chay" class="cell"><b>Thiết bị chữa cháy</b><span>Bình cầu, thiết bị chữa cháy tự động</span></RouterLink>
        <RouterLink to="/san-pham/sprinkler" class="cell"><b>Hệ thống Sprinkler</b><span>Đầu phun và thiết bị phụ trợ</span></RouterLink>
        <RouterLink to="/san-pham/lang-phun" class="cell"><b>Lăng phun chữa cháy</b><span>Lăng phun, lăng đa năng, lăng tạo bọt</span></RouterLink>
        <RouterLink to="/san-pham/voi-chua-chay" class="cell"><b>Vòi chữa cháy</b><span>Vòi D50, D65 và phụ kiện</span></RouterLink>
        <RouterLink to="/san-pham/tru-nuoc" class="cell"><b>Trụ nước chữa cháy</b><span>Trụ nổi, trụ ngầm, họng tiếp nước</span></RouterLink>
        <RouterLink to="/san-pham/van-hong-nuoc" class="cell"><b>Van và họng nước PCCC</b><span>Van góc, van chặn, van một chiều</span></RouterLink>
        <RouterLink to="/san-pham/may-bom" class="cell"><b>Máy bơm chữa cháy</b><span>Bơm điện, Diesel, bơm bù áp</span></RouterLink>
        <RouterLink to="/san-pham/chua-chay-bot" class="cell"><b>Hệ thống chữa cháy bọt</b><span>Foam, bồn, lăng và thiết bị tạo bọt</span></RouterLink>
        <RouterLink to="/san-pham/chua-chay-khi" class="cell"><b>Hệ thống chữa cháy khí</b><span>Bình khí, đầu phun, tủ điều khiển</span></RouterLink>
        <RouterLink to="/san-pham/tu-thiet-bi" class="cell"><b>Tủ và thiết bị PCCC</b><span>Tủ chữa cháy, tủ vòi, tủ thiết bị</span></RouterLink>
        <RouterLink to="/san-pham/thoat-hiem" class="cell"><b>Thiết bị thoát hiểm</b><span>Mặt nạ, đèn EXIT, đèn sự cố</span></RouterLink>
        <RouterLink to="/san-pham/vat-tu-phu-kien" class="cell"><b>Vật tư và phụ kiện PCCC</b><span>Ống thép, phụ kiện, khớp nối, giá đỡ</span></RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page { padding: 60px 0; min-height: 50vh; }
h1 { margin: 0 0 6px; font-size: 30px; }
.lead { margin: 0 0 24px; color: var(--muted); }
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.cell { display: block; border: 1px solid var(--line); border-radius: 6px; padding: 18px; background: var(--bg); }
.cell:hover { border-color: var(--top); }
.cell b { display: block; color: var(--top); margin-bottom: 4px; }
.cell span { color: var(--muted); font-size: 14px; }
@media (max-width: 1000px) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .grid { grid-template-columns: 1fr; } }
</style>
