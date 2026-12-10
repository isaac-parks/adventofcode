import getInput from '../utils.js';

const pattern = 'roygbv'.split('')

let pointer = 0


function getNextLength(next) {
    let count = 0
    while (pattern[pointer] !== next || count === 0) {
        if (!pattern.includes(next)) return 0
        count++
        pointer++
        if (pointer >= pattern.length) {
            pointer = 0
        }
    }

    return count
}

async function main(part) {
    const input = await getInput(2);

    // part 2
    const reversePattern = 'rvbgyo'
    const prio = {}
    for (let i in reversePattern) {
        prio[reversePattern[i]] = i
    }
    const sorted = input.split('').sort((a, b) => {
        return prio[a] - prio[b]
    })

    console.log(sorted.slice(500, 600))
    //

    let distance = 0
    for (let i of sorted) {
        distance += getNextLength(i)
    }



    return distance
}

const answer = await main()
console.log(answer)