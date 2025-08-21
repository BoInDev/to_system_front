// store/index.js
export const state = () => ({
  // ລາຍການເມນູທີ່ຈະໃຊ້ໃນ Sidebar
  navItems: [
    { title: 'ຈັດການຜູ້ໃຊ້', icon: 'mdi-account', to: '/' },
    { title: 'ຈັດການພະນັກງານ', icon: 'mdi-account-group-outline', to: '/employee_list' },
    { title: 'ຈັດການມື້ OT', icon: 'mdi-calendar-week-outline', to: '/ot-management' },
    { title: 'ຈັດການ File OT', icon: 'mdi-file-outline', to: '/ot-file-management' },
    { title: 'ລາຍງານ', icon: 'mdi-file-chart-outline', to: '/reports' },

  ],
  // state ສໍາລັບເກັບຊື່ຫົວຂໍ້ຂອງໜ້າປັດຈຸບັນ
  pageTitle: '',
})

export const mutations = {
  // ຟັງຊັນໃຊ້ປ່ຽນຄ່າ pageTitle
  SET_PAGE_TITLE(state, title) {
    state.pageTitle = title
  },
}

export const actions = {
  // ຟັງຊັນໃຊ້ເພື່ອອັບເດດ pageTitle ຈາກ route ປັດຈຸບັນ
  updatePageTitle({ commit, state }, routePath) {
    const currentItem = state.navItems.find(item => item.to === routePath)
    if (currentItem) {
      commit('SET_PAGE_TITLE', currentItem.title)
    } else {
      // ຖ້າບໍ່ພົບ route ໃນເມນູ (ເຊັ່ນ ໜ້າ Login ຫຼື 404)
      commit('SET_PAGE_TITLE', 'ລະບົບຈັດການ OT') // ຫຼືຕັ້ງຄ່າເປັນຄ່າເລີ່ມຕົ້ນ
    }
  },
}

export const getters = {
  // ໃຫ້ component ດຶງຂໍ້ມູນ navItems ໄປໃຊ້
  navItems: state => state.navItems,
  // ໃຫ້ component ດຶງຊື່ pageTitle ໄປໃຊ້
  pageTitle: state => state.pageTitle,
}
