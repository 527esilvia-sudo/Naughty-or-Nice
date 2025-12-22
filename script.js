function getPoints(value) {
    switch (value) {
        case 'nice':
            return 1
        case 'naughty':
            return -1
        default:
            return -1
    }
}

function checkNaughtyOrNice() {
    console.log('hello')
    const q1 = document.getElementById('q1').value
    const q2 = document.getElementById('q2').value
    const q3 = document.getElementById('q3').value
    const q4 = document.getElementById('q4').value
    const q5 = document.getElementById('q5').value


    const score = getPoints(q1) + getPoints(q2) + getPoints(q3) + getPoints(q4) + getPoints(q5)

    const resultDiv = document.getElementById('result')
    const modalBody = document.getElementById('modalBody')
    const emojiPopup = document.getElementById('emojiPopup')

    if (score > 2.5) {
        const niceMessage = '🎄 Ho ho ho! You\'re on the NICE list! Keep being awesome! 🎅'
        resultDiv.innerHTML = niceMessage
        resultDiv.className = 'mt-3 result-box nice'
        emojiPopup.textContent = '🎅'
    } else {
        const naughtyMessage = '😈 Oh no! You\'re on the NAUGHTY list! Time to turn it around! 🎁'
        resultDiv.innerHTML = naughtyMessage
        resultDiv.className = 'mt-3 result-box naughty'
        emojiPopup.textContent = '😈'
    }
    resultDiv.style.display = 'block'
    emojiPopup.style.display = 'block'
    setTimeout(() => {
        emojiPopup.style.display = 'none'
    }, 3000)
}