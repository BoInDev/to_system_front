// plugins/axios.js
export default function({ $axios }) {
  // ເພີ່ມ Token ໃສ່ Header ທຸກຄັ້ງທີ່ສົ່ງ request
  $axios.onRequest(config => {
    if (process.client) {
      const token = localStorage.getItem('token')
      if (token) config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // ຈັດການເມື່ອ Token ໝົດອາຍຸ ຫຼື ບໍ່ຖືກຕ້ອງ
  $axios.onError(error => {
    const status = error.response?.status
    const message = error.response?.data?.message?.toLowerCase() || ''

    if (
      status === 401 || status === 403 ||
      message.includes('token expired') ||
      message.includes('invalid token') ||
      message.includes('token is expired')
    ) {
      if (process.client && window.$nuxt) {
        window.$nuxt.$emit('session-expired')
      }
    }

    return Promise.reject(error)
  })
}
