var screenDiv = document.getElementById('result-screen');
var isResultShow = false;

function calculator() {
    var userInput = screenDiv.innerText;
    document.getElementById('small-screen').innerText = userInput;

    screenDiv.innerText = eval(userInput);
    isResultShow = true;
}

function editScreen(data) {

    if (isResultShow && data !== 'C' && data !== 'del') {
        screenDiv.innerText = '';
        document.getElementById('small-screen').innerText = '';
        isResultShow = false;
    }


    if (data === 'C') {
        screenDiv.innerText = '';
        document.getElementById('small-screen').innerText = '';
        isResultShow = false;
        return;
    }

    if (data === 'del') {
        var textLength= screenDiv.innerText.length
        screenDiv.innerText = screenDiv.innerText.slice(0, textLength-1);
        return;
    }

    screenDiv.innerText += data;
}