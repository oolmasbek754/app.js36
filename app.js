// Ochko hisoblash uchun funksiya.

function points(games) {
    let count = 0;
    for( el of games) {
        const result = el.split(':')
        const ourTeamScore = +result.slice(0, 1)
        const opponentTeamScore = +result.slice(-1)
       
        if(ourTeamScore > opponentTeamScore){
            count += 3
        } else if(ourTeamScore == opponentTeamScore) {
            count += 1
        }
    }
    return count
}
