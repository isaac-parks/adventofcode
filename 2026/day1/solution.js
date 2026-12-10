import getInput from '../utils.js';

async function main(part) {
    const input = await getInput(1);
    const countMap = {};

    for (let i of input) {
        if (!countMap[i]) {
            countMap[i] = 0
        }

        countMap[i] += 1
    }

    const sorted = Object.entries(countMap).sort((a, b) => {
        if (part == 1) {
            return b[1] - a[1]
        } else {
            return a[1] - b[1]
        }
    } )


    return sorted.slice(0, 3).reduce((acc, currentValue) => acc * currentValue[0], 1);

}

const answer = await main()
console.log(answer)