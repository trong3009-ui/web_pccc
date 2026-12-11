import { createRouter, createWebHistory } from 'vue-router'

// Import các trang (lazy-load)
const routes = [
  // ===== Trang chủ =====
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/web/Home.vue')
  },

  // ===== Giới thiệu =====
  {
    path: '/gioi-thieu',
    name: 'About',
    component: () => import('../views/web/About.vue')
  },
  {
    path: '/nang-luc',
    name: 'Capacity',
    component: () => import('../views/web/Capacity.vue')
  },

  // ===== Sản phẩm (tổng + 13 nhóm ngành hàng) =====
  {
    path: '/san-pham',
    name: 'Products',
    component: () => import('../views/web/Products.vue')
  },
  {
    path: '/san-pham/binh-chua-chay',
    name: 'BinhChuaChay',
    component: () => import('../views/web/product/BinhChuaChay.vue')
  },
  {
    path: '/san-pham/thiet-bi-chua-chay',
    name: 'ThietBiChuaChay',
    component: () => import('../views/web/product/ThietBiChuaChay.vue')
  },
  {
    path: '/san-pham/sprinkler',
    name: 'Sprinkler',
    component: () => import('../views/web/product/Sprinkler.vue')
  },
  {
    path: '/san-pham/lang-phun',
    name: 'LangPhun',
    component: () => import('../views/web/product/LangPhun.vue')
  },
  {
    path: '/san-pham/voi-chua-chay',
    name: 'VoiChuaChay',
    component: () => import('../views/web/product/VoiChuaChay.vue')
  },
  {
    path: '/san-pham/tru-nuoc',
    name: 'TruNuoc',
    component: () => import('../views/web/product/TruNuoc.vue')
  },
  {
    path: '/san-pham/van-hong-nuoc',
    name: 'VanHongNuoc',
    component: () => import('../views/web/product/VanHongNuoc.vue')
  },
  {
    path: '/san-pham/may-bom',
    name: 'MayBom',
    component: () => import('../views/web/product/MayBom.vue')
  },
  {
    path: '/san-pham/chua-chay-bot',
    name: 'ChuaChayBot',
    component: () => import('../views/web/product/ChuaChayBot.vue')
  },
  {
    path: '/san-pham/chua-chay-khi',
    name: 'ChuaChayKhi',
    component: () => import('../views/web/product/ChuaChayKhi.vue')
  },
  {
    path: '/san-pham/tu-thiet-bi',
    name: 'TuThietBi',
    component: () => import('../views/web/product/TuThietBi.vue')
  },
  {
    path: '/san-pham/thoat-hiem',
    name: 'ThoatHiem',
    component: () => import('../views/web/product/ThoatHiem.vue')
  },
  {
    path: '/san-pham/vat-tu-phu-kien',
    name: 'VatTuPhuKien',
    component: () => import('../views/web/product/VatTuPhuKien.vue')
  },

  // ===== Dự án =====
  {
    path: '/du-an',
    name: 'Projects',
    component: () => import('../views/web/Projects.vue')
  },
  {
    path: '/ho-so-chao-gia',
    name: 'Quotation',
    component: () => import('../views/web/Quotation.vue')
  },

  // ===== Đại lý =====
  {
    path: '/dai-ly',
    name: 'Agent',
    component: () => import('../views/web/Agent.vue')
  },
  {
    path: '/dang-ky-hop-tac',
    name: 'AgentRegister',
    component: () => import('../views/web/AgentRegister.vue')
  },

  // ===== Kiến thức PCCC =====
  {
    path: '/kien-thuc',
    name: 'Knowledge',
    component: () => import('../views/web/Knowledge.vue')
  },
  {
    path: '/huong-dan',
    name: 'Guide',
    component: () => import('../views/web/Guide.vue')
  },
  {
    path: '/tin-tuc',
    name: 'News',
    component: () => import('../views/web/News.vue')
  },
  {
    path: '/tu-van-ky-thuat',
    name: 'Advice',
    component: () => import('../views/web/Advice.vue')
  },

  // ===== Liên hệ =====
  {
    path: '/lien-he',
    name: 'Contact',
    component: () => import('../views/web/Contact.vue')
  },

  // ===== Không tìm thấy trang =====
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/web/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0 }
  }
})

export default router
