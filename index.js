const players = [
  { name: 'Bernard', email: 'bernard@example.com' },
  { name: 'Youchi', email: 'youchi@example.com' },
  { name: 'Yenting', email: 'yenting@example.com' },
  { name: 'Angela', email: 'angela@example.com' },
  { name: 'Yvonne', email: 'yvonne@example.com' },
  { name: 'Ellen', email: 'ellen@example.com' },
  { name: 'Walter', email: 'walter@example.com' },
  { name: 'Kevin', email: 'kevin@example.com' },
  { name: 'Tim', email: 'tim@example.com' },
  { name: 'Russell', email: 'russell@example.com' }
]

// 用來檢查彩券號碼是否重複
const tickets = []

function createTicket() {
  let ticket = ''
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

  //前兩個字符為大寫英文字母
  for (let i = 1; i <= 2; i++) {
    ticket += letters.charAt(Math.floor(Math.random() * letters.length))
  }
  //後四個字符為數字
  for (let j = 1; j <= 4; j++) {
    ticket += Math.floor(Math.random() * 10)
  }

  //檢查tickets陣列是否有重複號碼，存在會出現0~n，不存在返回-1
  if (tickets.indexOf(ticket) >= 0) {
    //遞迴，再呼叫一次，重新產生號碼
    return createTicket()
  } else {
    tickets.push(ticket)
    return ticket
  }
}
