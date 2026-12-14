import getInput from '../utils.js'

async function main(part) {
    let total_count = 0
    const locations = []
    let input = await getInput(3, '')
    input = input.split('\n')
    let max_row_idx = input[0].length - 1
    // Main loop to go through each current_row
    for (let current_row_idx in input) {
        current_row_idx = Number(current_row_idx)
        let current_row = input[current_row_idx]
        console.log('Main loop. Starting with this current_row', current_row_idx, current_row)
        // Loop for each character in the current_row

        console.log('Loop through each current_char in current_row')
        for (let current_char_idx in current_row) {
            current_char_idx = Number(current_char_idx)
            let current_char = current_row[current_char_idx]
            console.log('Char: ', current_char_idx, current_char)
            // if the character is not a # continue
            if (current_char !== '#' || current_char_idx >= max_row_idx) continue
            console.log('That current_char was a #, and it was not at the end. Looping through rest of current_row')
            // It is a #. Loop through the remaining portion of the current_row to find the next occuring #
            for (let next_char_idx = current_char_idx + 1; next_char_idx <= max_row_idx; next_char_idx++) {
                if (current_row[next_char_idx] !== '#') continue
                console.log('Found a pair!', current_row_idx, current_row, current_char_idx, next_char_idx)

                // current_char was a hashtag. Calculate where the positions of square could be
                let left_corner = current_char_idx // offset from the start of the current current_row to the first corner (left corner)
                let right_corner = next_char_idx // where the right corner should be from the start

                // welp i was wrong, just need to find exactly where the next current_row is we need to check
                let grid_length = right_corner - left_corner
                let next_row_idx = current_row_idx + grid_length
                if (next_row_idx >= input.length) continue
                let next_row = input[next_row_idx]
                if (next_row[left_corner] === '#' && next_row[right_corner] === '#') {
                    total_count += 1
                    console.log('Found a GRID ALIGNED square!')
                    console.log('Top current_row index', current_row_idx, ' | Bottom current_row', next_row_idx, ' | Corners ', left_corner, right_corner)
                    locations.push('top | left corner | right_corner | bottom', current_row_idx, left_corner, right_corner, next_row_idx)
                }

            // // now go through each other current_row and see if we find match left and right corners
            // console.log('Looking for the next corners...')
            // for (let next_row_idx = current_row_idx + 1; next_row_idx <= input.length - 1; next_row_idx++) {
            //     console.log('next current_row ', next_row_idx, input[next_row_idx])
            //     if (input[next_row_idx][left_corner] === '#' && input[next_row_idx][right_corner] === '#') {
            //         total_count += 1
            //         console.log('Found a square!')
            //         console.log('Top current_row index', current_row_idx, ' | Bottom current_row', next_row_idx, ' | Corners ', left_corner, right_corner)
            //         locations.push('top | left corner | right_corner | bottom', current_row_idx, left_corner, right_corner, next_row_idx)
            //     }
            // }
            }
        }
    }

    return total_count
}

const answer = await main()
console.log(answer)