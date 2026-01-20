var mili = 0;
var second = 0;
var minute = 0;
var hour = 0;

var miliSecond = document.getElementById('miliSeconds');
var seconds = document.getElementById('seconds');
var minutes = document.getElementById('minutes');
var hours = document.getElementById('hours');

var inter = null;  

function start() {
    if (inter !== null) return; 

    inter = setInterval(function () {
        mili++;
        miliSecond.innerHTML = mili;

        if (mili >= 100) {
            second++;
            seconds.innerHTML = second;
            mili = 0;
        }
        if (second >= 60) {
            minute++;
            minutes.innerHTML = minute;
            second = 0;
        }
        if (minute >= 60) {
            hour++;
            hours.innerHTML = hour;
            minute = 0;
        }
    }, 10);
}

function stop() {
    clearInterval(inter);
    inter = null; 
}

function reset() {
    stop(); 

    mili = 0;
    second = 0;
    minute = 0;
    hour = 0;

    miliSecond.innerHTML = 0;
    seconds.innerHTML = 0;
    minutes.innerHTML = 0;
    hours.innerHTML = 0;
}
