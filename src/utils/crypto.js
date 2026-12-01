/**
 * 轻量本地加密：XOR + URI 编码
 * 避免在本地缓存里明文存放资料 / 会话 / 订单；真实项目请改为服务端加密与鉴权
 */
const KEY = 'tala-island'

function xor(str, key) {
  let out = ''
  for (let i = 0; i < str.length; i++) {
    out += String.fromCharCode(str.charCodeAt(i) ^ key.charCodeAt(i % key.length))
  }
  return out
}

export function encrypt(obj) {
  try {
    return encodeURIComponent(xor(JSON.stringify(obj), KEY))
  } catch (e) {
    return ''
  }
}

export function decrypt(text) {
  try {
    return JSON.parse(xor(decodeURIComponent(text), KEY))
  } catch (e) {
    return null
  }
}
