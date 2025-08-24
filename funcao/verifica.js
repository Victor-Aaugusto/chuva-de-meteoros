

function itensidade (chuvas){

    if(chuvas.intensidade === "Fraca"){
       return  "1"
    } else if(chuvas.intensidade === "Média"){
       return  "2"
    } else if(chuvas.intensidade === "Forte com meteoros muito rápidos e de grande comprimento"){
        return "3"
    } else{
        return "irregular"
    }
}

function hemisferio (chuvas){
    if(chuvas.hemisferio >= 0){
        return 'Norte'
    } else{
        return 'Sul'
    }
}


export {itensidade, hemisferio}