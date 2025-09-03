// store/roles.js

// สถานะเริ่มต้น
export const state = () => ({
  list: [], // สำหรับเก็บรายการตำแหน่งทั้งหมด
  status: 'idle', // idle | loading | success | error
  error: null,
})

// Getters สำหรับดึงข้อมูลจาก state ไปใช้ใน component
export const getters = {
  all: state => state.list,
  status: state => state.status,
  error: state => state.error,
}

// Mutations สำหรับเปลี่ยนค่า state (ต้องเป็น synchronous)
export const mutations = {
  SET_LIST(state, roles) {
    state.list = roles
  },
  SET_STATUS(state, status) {
    state.status = status
  },
  SET_ERROR(state, error) {
    state.error = error
  },
}

// Actions สำหรับทำงานแบบ asynchronous (เช่น เรียก API)
export const actions = {
  // Action สำหรับดึงข้อมูลตำแหน่งทั้งหมด
  async fetchAll({ commit, state }) {
    // ถ้าข้อมูลเคยโหลดสำเร็จแล้ว ไม่ต้องโหลดซ้ำ (ป้องกันการเรียก API โดยไม่จำเป็น)
    if (state.status === 'success') {
      return
    }

    commit('SET_STATUS', 'loading')
    commit('SET_ERROR', null)

    try {
      // ใช้ this.$axios ที่ Nuxt เตรียมไว้ให้
      // เราจะเรียก /api/... ตามที่ตั้งค่าใน proxy
      // หมายเหตุ: Backend ของคุณใช้ POST, หากเป็นไปได้ควรเปลี่ยนเป็น GET สำหรับการดึงข้อมูล
      const response = await this.$axios.post('/api/masterdata/dropdown/role/all')

      if (response.data && response.data.status === 200) {
        commit('SET_LIST', response.data.data)
        commit('SET_STATUS', 'success')
      } else {
        // กรณี API ตอบ 200 แต่ status ภายในไม่ใช่ 200
        throw new Error('API response indicates an error')
      }
    } catch (error) {
      console.error('Error fetching roles:', error)
      const errorMessage = 'ບໍ່ສາມາດໂຫຼດຂໍ້ມູນຕຳແໜ່ງໄດ້'
      commit('SET_ERROR', errorMessage)
      commit('SET_STATUS', 'error')
    }
  },
}
