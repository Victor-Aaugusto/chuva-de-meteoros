    const data = new Date()

    let ano = data.getFullYear()
    let mes = data.getMonth()
    let dia = data.getDate()
    
    const dataFormatada = new Date(ano, mes, dia).getTime()

function chuvasVistas (chuvas){

    let [mesInicio, diaInicio] = chuvas.inicio.split('/')
    let [mesFim, diaFim] = chuvas.fim.split('/')
    mesInicio = Number(mesInicio)
    diaInicio = Number(diaInicio)
    mesFim = Number(mesFim)
    diaFim = Number(diaFim)


    const inicio = new Date(ano,mesInicio -1, diaInicio).getTime()
    const fim = new Date(ano,mesFim -1,diaFim).getTime()
     
    return dataFormatada >= inicio && dataFormatada <= fim 
}

function verificaAno(chuvas){
    let [mesInicio] = chuvas.inicio.split('/')
    let [mesFim] = chuvas.fim.split('/')

    mesInicio = Number(mesInicio)
    mesFim = Number(mesFim)

    if(mesFim < mesInicio){
        return ano + 1
    } else{
        return ano
    }
}

export  {chuvasVistas, verificaAno}

// const proximasChuvas = Chuvademeteoros.filter(chuvasVistas)

// const chuvaVistaHoje = proximasChuvas.slice(0,1)
