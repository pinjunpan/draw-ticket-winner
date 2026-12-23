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

function drawWinner(players, prize) {
  // 將輸出的部分放到 announceMsg 中進行處理，將抽與公布的動作分開

  //隨機得獎名單的索引
  const index = Math.floor(Math.random() * players.length)
  //將抽出的名單刪除，避免重複，使用.splice()的回傳值是被刪除的陣列
  //陣列改物件，以便announceMsg()取得屬性
  const Winner = players.splice(index, 1)[0]

  //抽出得獎者後，呼叫announceMsg()公布
  announceMsg(Winner, prize)
}

function announceMsg(winner, prize) {
  console.log(`${winner.ticket} | ${encodeName(winner.name)} | ${encodeEmail(winner.email)} | ${prize}`)
}

function encodeName(name) {
  //擷取前兩個字符，其餘字符以*代替
  return name.slice(0, 2).concat(('*').repeat(name.length - 2))
}

function encodeEmail(email) {
  //將'@'前後分成兩部分
  let frontEmail = email.slice(0, email.indexOf('@'))
  let endEmail = email.slice(email.indexOf('@'))

  //把@前的字串用無條件捨去顯示一半，其餘用...取代
  //再合併@後的字串
  return frontEmail.slice(0, Math.floor(frontEmail.length / 2)).concat('...').concat(endEmail)
}

// 1. each player gets a lottery ticket
for (let i = 0; i < players.length; i++) {
  //物件可以透過[]新增屬性，對應到announceMsg的winner.ticket
  players[i]['ticket'] = createTicket()
}
//drawWinner()隨機選取index，會跟tickets順序不同
//console.log(tickets)

// 2. draw 3 winners and announce the results
drawWinner(players, '頭獎')
drawWinner(players, '貮獎')
drawWinner(players, '叁獎')

// 3. the rest of players get participation award
for (let i = 0; i < players.length; i++) {
  //呼叫announceMsg()顯示'參加獎'，其餘參加者用迴圈遞迴
  announceMsg(players[i], '參加獎')
}
