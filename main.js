// 1. Criação da classe de abstração (Classe Mãe)
class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    acelerar() {
        console.log(`O ${this.modelo} está acelerando... Vrumm!`);
    }

    detalhes() {
        console.log(`Veículo: ${this.marca} ${this.modelo} (${this.ano})`);
    }
}

// 2. Criação de duas classes herdeiras (Classes Filhas)

// Classe Carro herda de Veiculo
class Carro extends Veiculo {
    constructor(marca, modelo, ano, portas) {
        super(marca, modelo, ano); // Chama o construtor da classe mãe
        this.portas = portas;
    }

    abrirPortaMalas() {
        console.log(`Abrindo o porta-malas do ${this.modelo}...`);
    }
}

// Classe Moto herda de Veiculo
class Moto extends Veiculo {
    constructor(marca, modelo, ano, cilindradas) {
        super(marca, modelo, ano);
        this.cilindradas = cilindradas;
    }

    empinar() {
        console.log(`A moto ${this.modelo} está empinando!`);
    }
}

// 3. Criação de três instâncias de objetos

const carroDoJoao = new Carro("Toyota", "Corolla", 2022, 4);
const motoDaMaria = new Moto("Honda", "CB 500", 2023, 500);
const carroDaAna = new Carro("Fiat", "Uno", 2010, 2);

// Testando os objetos (Opcional, apenas para ver funcionar no console)
carroDoJoao.detalhes();
carroDoJoao.acelerar();
carroDoJoao.abrirPortaMalas();

console.log("----------------");

motoDaMaria.detalhes();
motoDaMaria.empinar();

console.log("----------------");

carroDaAna.detalhes();