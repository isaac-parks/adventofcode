import getInput from '../utils.js'
async function main(part) {
    let total_count = 0
    let input = await getInput(3, '')
    input = input.split('\n')
    const max_char_column_idx = input[0].length - 1
    const max_rows_idx = input.length - 1
    for (let top_left_row_idx in input) {
        top_left_row_idx = Number(top_left_row_idx)
        let top_left_row = input[top_left_row_idx]
        for (let top_left_char_idx in top_left_row) {
            top_left_char_idx = Number(top_left_char_idx)
            let top_left_char = top_left_row[top_left_char_idx]
            if (top_left_char !== '#' || top_left_char_idx === max_char_column_idx) continue
            let char_idx_right = top_left_char_idx + 1
            for (let top_right_row_idx = top_left_row_idx; top_right_row_idx <= max_rows_idx; top_right_row_idx++) {
                for (let top_right_char_idx = char_idx_right; top_right_char_idx <= max_char_column_idx; top_right_char_idx++) {
                    if (input[top_right_row_idx][top_right_char_idx] !== '#') continue
                    const vertical_distance = top_right_row_idx - top_left_row_idx,
                        horizontal_distance = top_right_char_idx - top_left_char_idx,
                        bottom_left_row_idx = top_left_row_idx + horizontal_distance,
                        bottom_left_char_idx = top_left_char_idx - vertical_distance,
                        bottom_right_row_idx = top_right_row_idx + horizontal_distance,
                        bottom_right_char_idx = top_right_char_idx - vertical_distance,
                        invalid_bottom_left = bottom_left_row_idx > max_rows_idx || bottom_left_char_idx > max_char_column_idx || input[bottom_left_row_idx][bottom_left_char_idx] !== '#',
                        invalid_bottom_right = bottom_right_row_idx > max_rows_idx || bottom_right_char_idx > max_char_column_idx || input[bottom_right_row_idx][bottom_right_char_idx] !== '#'
                    if (invalid_bottom_left || invalid_bottom_right) continue
                    total_count += 1
                }
            }
        }
    }
    return total_count
}

const answer = await main()
console.log(answer)
