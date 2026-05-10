function deleteme(){
    document.querySelector("#output").value = ""

}
function calc(data){

    let output = document.querySelector('#output');

    if(output.value === "0" && data !== "+" && data !== "-" && data !== "*" && data !== "/"){
        output.value = data;
    }else{
        output.value += data;
    }

}

function result(){
    let x =  document.querySelector('#output').value;
    let y = eval(x)
     document.querySelector('#output').value = y

}