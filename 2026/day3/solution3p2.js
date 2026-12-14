import getInput from '../utils.js'
// Man this turned out to be a mess.
// I sort of misunderstood the problem both times, especially in part 2.
// The description says they "don't actually require that the trees be planted in a grid-aligned way."
// I mistook this for meaning that the vertical and horizontal height did not have to be equal between the sides, which isn't what it wants.
// They DO have to be grid aligned, they can just be in any orientation. This actually makes it easier.
// My approach was to scan through and find a #. Once one was found, we assume it is the top left corner of the square.
// Next we have to find the top right of the square. We know the top right can't be to the left of the top left, so we scan all characters
// to the right of the char/column index, starting at the row we found the top left corner.
// If we find a #, we assume it is the top right. Now that we have the top left and right, we don't have to loop to find
// the bottom left and right. Since the square is grid align we can caluclate them. For example, to find the bottom left
// corner, we move down by the horizontal distance between the top and right corner, then left by the vertical distance between the top and right corner.
// We can do the same with the bottom right corner by starting at the top right corner.
async function main(part) {
    let total_count = 0
    let input = await getInput(3, '')
    input = input.split('\n')
    const max_char_column_idx = input[0].length - 1
    const max_rows_idx = input.length - 1
    // Main loop to go through each row. The goal of the main loop is to find #, which we treat as the top left of a square.
    for (let top_left_row_idx in input) {
        top_left_row_idx = Number(top_left_row_idx)
        let top_left_row = input[top_left_row_idx]
        console.log('Main loop. Starting with this top_left_row', top_left_row_idx, top_left_row)
        for (let top_left_char_idx in top_left_row) {
            top_left_char_idx = Number(top_left_char_idx)
            let top_left_char = top_left_row[top_left_char_idx]
            // if the character is not a # continue. We are trying to find the top left corner for a square, so It cannot be the last character in the row
            if (top_left_char !== '#' || top_left_char_idx === max_char_column_idx) continue
            console.log('That top_left_char was a #, and it was not at the end. Looping through rest of top_left_row')
            // It is a #. Loop through the remaining portion of the top_left_row AND all other rows to find any occuring #.
            // We are trying to find valid top right corners
            let char_idx_right = top_left_char_idx + 1
            for (let top_right_row_idx = top_left_row_idx; top_right_row_idx <= max_rows_idx; top_right_row_idx++) {
                for (let top_right_char_idx = char_idx_right; top_right_char_idx <= max_char_column_idx; top_right_char_idx++) {
                    if (input[top_right_row_idx][top_right_char_idx] !== '#') continue
                    console.log('Potential pair!', top_left_row_idx, top_left_row, top_left_char_idx, top_right_char_idx)

                    // top_left_char was a hashtag. Calculate where the positions of square could be
                    const vertical_distance = top_right_row_idx - top_left_row_idx
                    console.log('Vertical distance', vertical_distance)
                    const horizontal_distance = top_right_char_idx - top_left_char_idx
                    console.log('Horizontal distance', horizontal_distance)
                    // Now need to find the bottom left corner. Move the char index to the left horizontally by the VERTICAL distance
                    // Move the row index DOWN vertically by the horizontal distance
                    const bottom_left_row_idx = top_left_row_idx + horizontal_distance
                    const bottom_left_char_idx = top_left_char_idx - vertical_distance
                    const bottom_right_row_idx = top_right_row_idx + horizontal_distance
                    const bottom_right_char_idx = top_right_char_idx - vertical_distance
                    const invalid_bottom_left = bottom_left_row_idx > max_rows_idx || bottom_left_char_idx > max_char_column_idx || input[bottom_left_row_idx][bottom_left_char_idx] !== '#'
                    const invalid_bottom_right = bottom_right_row_idx > max_rows_idx || bottom_right_char_idx > max_char_column_idx || input[bottom_right_row_idx][bottom_right_char_idx] !== '#'
                    console.log('Calculated bottom left row / char', bottom_left_row_idx, bottom_left_char_idx)
                    console.log('Calculated bottom right row / char', bottom_right_row_idx, bottom_right_char_idx)
                    if (invalid_bottom_left || invalid_bottom_right) continue
                    console.log('Square found!')
                    total_count += 1
                // This was my first attempt, it works, but it also finds squares that are not formatted in a grid algined way.
                // for (let bottom_left_row_idx = top_left_row_idx + 1; bottom_left_row_idx <= max_char_column_idx; bottom_left_row_idx++) {
                //     let bottom_left_row = input[bottom_left_row_idx]
                //     console.log('trying to find bottom left in row', bottom_left_row)
                //     for (let next_bottom_left_char_idx = 0; next_bottom_left_char_idx <= left_corner; next_bottom_left_char_idx++) {
                //         if (next_bottom_left_char_idx > left_corner) continue
                //         if (bottom_left_row[next_bottom_left_char_idx] !== '#') continue
                //         // See if the corresponding right corner is correct
                //         console.log('bottom left row index', bottom_left_row_idx)
                //         console.log('bottom left char index', next_bottom_left_char_idx)
                //         let bottom_right_row_idx = bottom_left_row_idx + vertical_distance
                //         console.log('Bottom right index', bottom_left_row_idx)
                //         let bottom_right_char_idx = next_bottom_left_char_idx + horizontal_distance
                //         console.log('Bottom right char idx', bottom_right_char_idx)
                //         if (bottom_right_row_idx > input.length - 1 || bottom_right_char_idx > input[0].length - 1) continue
                //         if (input[bottom_right_row_idx][bottom_right_char_idx] === '#') {
                //             console.log('Square found!')
                //             total_count += 1
                //         }
                //     }
                // }
                }
            }
        }
    }

    return total_count
}

const answer = await main()
console.log(answer)