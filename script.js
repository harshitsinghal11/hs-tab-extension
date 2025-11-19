setInterval(() => {
    const a = new Date()
    let hrs = document.body.querySelectorAll(".hrs")[0]
    let min = document.body.querySelectorAll(".min")[0]
    let sec = document.body.querySelectorAll(".sec")[0]
    hrs.innerHTML = a.getHours()
    min.innerHTML = a.getMinutes()
    sec.innerHTML = a.getSeconds()
    
    let date = document.body.querySelectorAll(".date")[0]
    let day = document.body.querySelectorAll(".day")[0]
    let month = document.body.querySelectorAll(".month")[0]
    let year = document.body.querySelectorAll(".year")[0]
    let dayList = ["Sunday, ", "Monday, ", "Tuesday, ", "Wednesday, ", "Thursday, ", "Friday, ", "Saturday, "]
    let dayFN = a.getDay()
    let monthList = [" January", " Februray", " March", " April", " May", " June", " July", " Aug", " September", " October", " November", " December"]
    let monthFN = a.getMonth()
    date.innerHTML = a.getDate()
    day.innerHTML = dayList[dayFN]
    month.innerHTML = monthList[monthFN]
    year.innerHTML = a.getFullYear()
}, 1000);