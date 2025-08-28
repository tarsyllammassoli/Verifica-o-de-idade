function verify() {
    var idade = window.document.getElementById("idade")
    var res = window.document.getElementById("res")
    var idaderes = Number(idade.value)

        if(idaderes >= 18){
        res.innerHTML = "Você é <strong>MAIOR</strong> de idade!"
        }
        else{
        res.innerHTML = "Você é <strong>MENOR</strong> de idade."
        }
    }