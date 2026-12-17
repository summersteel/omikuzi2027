const nameInput = document.getElementById('nameInput');
const result = document.getElementById('result');
const resultName = document.getElementById('resultName');
const resultValues = document.getElementsByClassName('resultValue');

const results = [
    [
        '1億再生！！',
        '5千万再生！',
        '1千万再生！',
        '5百万再生！',
        '1百万再生！',
    ], [
        'hihihiA',
        'hihiG#',
        'hihiF#',
        'hihiD#',
        'hihiD',
        'hihiC',
        'hihiA#',
    ], [
        '可愛いミクの声ができるかも！',
        'とにかく高音を出そう！',
        '低音イケボミクもありかも！',
    ]
]

async function start() {
    //ver.style.width = '100%';
    resultName.textContent = `${nameInput.value}さんの運勢は！？`;
    const encoder = new TextEncoder();
    const data = encoder.encode(nameInput.value);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = new Uint32Array(hashBuffer);
    const hash = hashArray[0];
    for (let i = 0; i < resultValues.length; i++) {
        const j = hash % results[i].length;
        resultValues[i].textContent = results[i][j];
    }
    result.classList.remove('hidden');
}

const startButton = document.getElementById('startButton');
startButton.addEventListener('click', start);