document.getElementById('11').addEventListener('click', function() {
    const num = document.getElementById('33').value
    const password = document.getElementById('22').value
    const xhr = new XMLHttpRequest();
    
    if (num === '111' && password === '222'){
        xhr.open("GET", "./html/success.html", true);
    }
    else {
        xhr.open("GET", "./html/fail.html", true);
    }

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) { // Request is complete
            if (xhr.status === 200) { // Successful response
                document.body.innerHTML = xhr.responseText
            } else {
                console.error("Error: " + xhr.status);
            }
        }
    };
    xhr.send(); // Send the request
})

/*document.getElementById('11').addEventListener('click', function() {
    const num = document.getElementById('33').value
    const password = document.getElementById('22').value
    
    if (num === '111' && password === '222'){
        window.location.href = './html/success.html'
    }
    else {
        window.location.href = './html/fail.html'
    }
})*/