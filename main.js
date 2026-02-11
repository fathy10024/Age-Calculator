let input_date = document.querySelector("#date")
let btn = document.querySelector("#btn")
let box = document.querySelector(".input-box")
let result = document.querySelector(".result")


input_date.max = new Date().toISOString().split('T')[0] // Don't know that
btn.onclick = function () {

    if (!input_date.value) {
        window.alert("Select Your Birthday")
    }
    else {
        result.innerHTML = ""
        let birtDay = new Date(input_date.value)

        let d1 = birtDay.getDate();
        let m1 = birtDay.getMonth() + 1;
        let y1 = birtDay.getFullYear();

        let today = new Date();
        let d2 = today.getDate();
        let m2 = today.getMonth() + 1;
        let y2 = today.getFullYear();

        let y3, m3, d3;
        y3 = y2 - y1;

        //days
        if (d2 < d1) {
            m2--;
            let daysInPrevMonth = new Date(y2, m2, 0).getDate();
            d3 = daysInPrevMonth + d2 - d1;
        } else {
            d3 = d2 - d1;
        }

        // Months
        if (m2 < m1) {
            y2--;
            m3 = 12 + m2 - m1;
        } else {
            m3 = m2 - m1;
        }

        // Years
        y3 = y2 - y1;

        // result 
        let p = document.createElement("p")
        let text = document.createTextNode(`You have ${y3} years and ${m3} months and ${d3} days`)
        p.append(text)
        result.append(p)
        p.style.fontWeight = "bold"
    }

};



