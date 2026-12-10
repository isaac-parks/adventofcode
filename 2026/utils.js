import fs from 'node:fs/promises';
export default async function getInput(day, session_id) {
    const inputFilePath = `day${day}/input${day}.txt`
    let fileData;
    try {fileData = await fs.readFile(inputFilePath, 'utf8');} catch {''}

    if(fileData) {
        return fileData.split('\n')
    }

    const response = await fetch(`https://adventofcode.com/2026/day/${day}/input`,
        {headers: {'Cookie': `session=${session_id}`}}
    );

    const body = await response.text()
    await fs.writeFile(inputFilePath, body, 'utf8');

    return body.split('\n')
}