const balanceVL =  (victories, loses) => victories - loses;
const result = balanceVL (55, 5)
const elo = rating(result);


function rating(balanceVL) {
    const points = [10, 20, 50, 80, 90, 100];
    const ranking = ['Ferro', 'Bronze', 'Prata', 'Ouro', 'Diamante', 'Lendário', 'Imortal'];
    let elo = balanceVL;

    for (let iterador = 0; iterador < points.length; iterador++) {
        
        if (elo <= points[iterador]) {
            elo = ranking[iterador];
            break
        } 
        
        if (elo > 100) {
            elo = ranking[6];
            break
        }
    }

    return elo;
}

function message() {    
    const message = `O Herói tem de saldo de **${result}** está no nível de **${elo}**`
    
    return message;
}

console.log(message());