function time(){
let hour = document.getElementById('hour')
let minutes = document.getElementById('minutes')
let seconds = document.getElementById('seconds')
let ampm = document.getElementById('ampm')

let h = new Date().getHours()
let m = new Date().getMinutes()
let s = new Date().getSeconds()

let periods = h >= 12? "PM":"AM"
if(h>12){
    h=h-12;
}
if(h===0){
    h=12;
}
h=(h<10)?"0"+h:h
m=(m<10)?"0"+m:m
s=(s<10)?"0"+s:s


hour.innerHTML= h
minutes.innerHTML = m
seconds.innerHTML = s
ampm.innerHTML = periods
}
setInterval(time,1000)
function date(){
    let day = document.getElementById('day')
    let months = document.getElementById('months')
    let year = document.getElementById('year')


    let d =new Date().getDate()
    let u =new Date().getMonth()
    let y =new Date().getFullYear()
 day.innerHTML=d
 months.innerHTML=u
 year.innerHTML=y
}
setInterval(date,1000)