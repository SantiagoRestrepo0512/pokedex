export const setCookie = (name, value, days = 30) => {
  const date = new Date()
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)

  document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`
}

export const getCookie = (name) => {
  const cookies = document.cookie.split('; ')
  const found = cookies.find(row => row.startsWith(name + '='))
  return found ? found.split('=')[1] : null
} 