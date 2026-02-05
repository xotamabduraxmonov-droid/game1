const input  = document.querySelector('.input')
const button = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox  = document.querySelector('.game__box')

let score = 0;
let time  = 0;
let interval = 0;


button.addEventListener('click', () => {
    if(input.value >= 5) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        startGame()
    } else {
        alert('Для старта игры введите минимум 5 секунд')
    }
})


gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball') || 
       event.target.classList.contains('square') || 
       event.target.classList.contains('triangle')) {
        score++
        event.target.remove()
        createShape()
    }
})


function startGame() {
    button.disabled = true
    gameTime.innerHTML = time
    interval = setInterval(decreaseTime, 1000)
    createShape()
}


function decreaseTime() {
    if(time <= 0) {
        gameTime.innerHTML = 0
        endGame()
    } else {
        time--
        gameTime.innerHTML = time
    }
}


function endGame() {
    button.disabled = false
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
    clearInterval(interval)
}


function createShape() {
    const types = ['ball', 'square', 'triangle']
    const type = types[random(0, types.length - 1)]

    let shape = document.createElement('div')
    shape.classList.add(type)

    const size = random(10, 40)

    const r = random(0, 255)
    const g = random(0, 255)
    const b = random(0, 255)
    const color = `rgb(${r},${g},${b})`


    if(type === 'ball') {
        shape.style.width = size + 'px'
        shape.style.height = size + 'px'
        shape.style.borderRadius = '50%'
        shape.style.backgroundColor = color
    } else if(type === 'square') {
        shape.style.width = size + 'px'
        shape.style.height = size + 'px'
        shape.style.backgroundColor = color
    } else if(type === 'triangle') {
        shape.style.width = 0
        shape.style.height = 0
        shape.style.borderLeft = `${size/2}px solid transparent`
        shape.style.borderRight = `${size/2}px solid transparent`
        shape.style.borderBottom = `${size}px solid ${color}`
    }

    const params = gameBox.getBoundingClientRect()
    const left = random(0, params.width - size)
    const top = random(0, params.height - size)

    shape.style.position = 'absolute'
    shape.style.left = left + 'px'
    shape.style.top  = top + 'px'

    gameBox.append(shape)
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}
