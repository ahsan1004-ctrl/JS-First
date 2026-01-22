document.getElementById("clears").onclick = () => {
    document.getElementById("state").innerText = ""
}
document.getElementById("clearo").onclick = () => {
    document.getElementById("out").innerText = ""
}



document.getElementById("alertname").onclick = () => {
    let name = "Muhammad Ahsan Butt "
    alert(name)
    document.getElementById("state").innerText = name
}

document.getElementById("alertnum").onclick = () => {

    let num = 123
    alert(num)
    document.getElementById("state").innerHTML = num
    document.getElementById("out").innerHTML = num
}



document.getElementById("showvar").onclick = () => {
    let firstname = "Muhammad "
    let lastname = "Ahsan"
    let fullname = "My name is " + firstname + lastname
    document.getElementById("out").innerText = fullname

    document.getElementById("state").innerHTML = '<div>let firstname = "Muhammad"</br> let lastname = <span>"Ahsan"</span> </br>let fullname = firstname + lastname </div>'
}


document.getElementById("showcam").onclick = () => {
    camel = "WeAreLearningWebAndMobileAppDevelopmentAtSMIT"
    alert(camel)
    document.getElementById("state").innerText = camel
    document.getElementById("out").innerText = camel
}

document.getElementById("showsum").onclick = () => {
    num1 = 30
    num2 = 20
    sum = num1 + num2
    _sum = "<b>num1 = 30</b>  <br>  <b>num2 = 20</b></br> <b>sum = num1 + num2</b>"
    document.getElementById("out").innerText = "Sum =" + " " + sum
    document.getElementById("state").innerHTML = _sum

}

document.getElementById("showsub").onclick = () => {
    num1 = 30
    num2 = 20
    sub = num1 - num2
    _sub = "<b>num1 = 30</b>  <br>  <b>num2 = 20</b></br> <b>sub = num1 - num2</b>"
    document.getElementById("out").innerText = "Sub =" + " " + sub
    document.getElementById("state").innerHTML = _sub

}




document.getElementById("showmul").onclick = () => {
    num1 = 40
    num2 = 20
    mul = num1 * num2
    _mul = "<b>num1 = 40</b>  <br>  <b>num2 = 20</b></br> <b>Multiply = num1 * num2</b>"
    document.getElementById("out").innerText = "Multiply =" + " " + mul
    document.getElementById("state").innerHTML = _mul

}


document.getElementById("showdev").onclick = () => {
    num1 = 40
    num2 = 20
    dev = num1 / num2
    _dev = "<b>num1 = 40</b>  <br>  <b>num2 = 20</b></br> <b>Devide = num1 / num2</b>"
    document.getElementById("out").innerText = "Devide =" + " " + dev
    document.getElementById("state").innerHTML = _dev

}


document.getElementById("cal").onclick = () => {
    _cal = 36 / 6 + 10 - 4 ** 2 + (3 - 2)
    cal_ =  "36 / 6 + 10 - 4 ** 2 + (3 - 2)"
    document.getElementById("out").innerText = "Answer =" + " " + _cal
    document.getElementById("state").innerText = cal_

}


