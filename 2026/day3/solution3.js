import getInput from '../utils.js';

async function main(part) {
    let total_count = 0
    const locations = []
    let input = await getInput(3, '')
    input = input.split('\n')
    let max_row_idx = input[0].length - 1
    // Main loop to go through each row
    for (let row_idx in input) {
       row_idx = Number(row_idx)
       let row = input[row_idx]
       console.log('Main loop. Starting with this row', row_idx, row)
       // Loop for each character in the row
        
       console.log('Loop through each char in row')
       for (let char_idx in row) {
        char_idx = Number(char_idx)
        let char = row[char_idx]
        console.log('Char: ', char_idx, char)
        // if the character is not a # continue
        if (char !== '#' || char_idx >= max_row_idx) continue;
        console.log('That char was a #, and it was not at the end. Looping through rest of row')
        // It is a #. Loop through the remaining portion of the row to find the next occuring #
        console.log('character index', char_idx)
        const rest_of_row = row.slice(char_idx + 1)
        console.log('rest of row', rest_of_row)
        for (let next_char_idx = char_idx + 1; next_char_idx <= max_row_idx; next_char_idx++) {
            if (row[next_char_idx] !== '#') continue;
            console.log('Found a pair!', row_idx, row, char_idx, next_char_idx)

            // char was a hashtag. Calculate where the positions of square could be
            let left_corner = char_idx // offset from the start of the current row to the first corner (left corner)
            let right_corner = next_char_idx // where the right corner should be from the start

            // welp i was wrong, just need to find exactly where the next row is we need to check
            let grid_length = right_corner - left_corner
            let next_row_idx = row_idx + grid_length;
            if (next_row_idx >= input.length) continue;
            let next_row = input[next_row_idx]
            if (next_row[left_corner] === '#' && next_row[right_corner] === '#') {
                total_count += 1
                console.log('Found a GRID ALIGNED square!')  
                console.log('Top row index', row_idx, ' | Bottom row', next_row_idx, ' | Corners ', left_corner, right_corner)
                locations.push('top | left corner | right_corner | bottom', row_idx, left_corner, right_corner, next_row_idx)
            }

            // // now go through each other row and see if we find match left and right corners
            // console.log('Looking for the next corners...')
            // for (let next_row_idx = row_idx + 1; next_row_idx <= input.length - 1; next_row_idx++) {
            //     console.log('next row ', next_row_idx, input[next_row_idx])
            //     if (input[next_row_idx][left_corner] === '#' && input[next_row_idx][right_corner] === '#') {
            //         total_count += 1
            //         console.log('Found a square!')
            //         console.log('Top row index', row_idx, ' | Bottom row', next_row_idx, ' | Corners ', left_corner, right_corner)
            //         locations.push('top | left corner | right_corner | bottom', row_idx, left_corner, right_corner, next_row_idx)
            //     }
            // }
        }
       } 
    }

    return total_count
}

const answer = await main()
console.log(answer)