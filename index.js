import chuvademeteoros from './dados/dados.js'
import {chuvasVistas, verificaAno} from './funcao/funcao.js'
import {itensidade, hemisferio } from './funcao/verifica.js'


let chuvas = chuvademeteoros.filter(chuvasVistas)

let chuvaVistasHoje = chuvas.slice(0, 1)
let proximasChuvas = chuvas.slice(1, chuvas.length)


console.log(`NOME DA CHUVA`.padEnd(30, ' ') + "- INTENSIDADE".padEnd(30, ' ') + '- HEMISFERIO'.padEnd(30, ' ') + '- PERIODO')
chuvaVistasHoje.forEach(chuva =>{
  console.log(chuva.nome + " ".padEnd(12, ' ') +  + itensidade(chuva) + " " + chuva.intensidade + " ".padEnd(25, ' ')  + hemisferio(chuva) + " ".padEnd(18, ' ')+ verificaAno(chuva)+ "/" + chuva.inicio + " ".padEnd(0, ' ') + " a "+ verificaAno(chuva) + "/" + chuva.fim)
})

console.log('PROXIMAS CHUVAS:')
console.log(`NOME DA CHUVA`.padEnd(30, ' ') + "- INTENSIDADE".padEnd(30, ' ') + '- HEMISFERIO'.padEnd(30, ' ') + '- PERIODO')
proximasChuvas.forEach(chuva =>{
  console.log(chuva.nome + " ".padEnd(12, ' ') +  + itensidade(chuva) + " " + chuva.intensidade + " ".padEnd(25, ' ')  + hemisferio(chuva) + " ".padEnd(18, ' ')+ verificaAno(chuva)+ "/" + chuva.inicio + " ".padEnd(0, ' ') + " a "+ verificaAno(chuva) + "/" + chuva.fim)
})