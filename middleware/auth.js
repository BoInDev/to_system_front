// middleware/auth.js
export default function ({ route, redirect }) {
  // ตรวจสอบว่ามี token เก็บอยู่หรือไม่ (ในตัวอย่างนี้คือ localStorage)
  const isAuthenticated = !!localStorage.getItem('auth_token')

  // ถ้าผู้ใช้ยังไม่ล็อกอิน และกำลังพยายามเข้าหน้าที่ไม่ใช่หน้า login
  if (!isAuthenticated && route.path !== '/login') {
    // ให้ redirect ไปที่หน้า login
    return redirect('/login')
  }

  // ถ้าผู้ใช้ล็อกอินแล้ว และพยายามจะเข้าหน้า login อีก
  if (isAuthenticated && route.path === '/login') {
    // ให้ redirect ไปที่หน้าแรกเลย
    return redirect('/')
  }
}
