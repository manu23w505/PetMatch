const ap1= Vue.createApp({
    data(){
        return {
            titulo: 'Bienvenido a PetMatch',
            subtitulo: '¡El mejor amigo de tu mascota está a sólo un click de distancia!'
        }
    }
});
ap1.mount('#app')
const ap2= Vue.createApp({
    data(){
        return{
            mascotas: [
                {nombre:"Chewes", especie:"Perro", distancia:"2 km" },
                {nombre:"Luna", especie:"Gato", distancia:"1 km" },
                {nombre:"Max", especie:"Perro", distancia:"3 km" },
                {nombre:"Mia", especie:"Gato", distancia:"5 km" },
                {nombre:"Rocky", especie:"Iguana", distancia:"4 km" },
                {nombre:"Alitas", especie:"Pájaro", distancia:"2 km" },
                {nombre:"Nemo", especie:"Pez", distancia:"1.5 km"},
                {nombre:"Bola de Nieve", especie:"Conejo", distancia:"3.5 km" },
                {nombre:"Torty", especie:"Tortuga", distancia:"2.5 km" },
                {nombre:"Serpy", especie:"Serpiente", distancia:"3.4 km"},
                {nombre:"Daisy", especie:"Hámster", distancia:"1.8 km"},
                {nombre:"Kiki", especie:"Pájaro", distancia:"4.1 km"},
                {nombre:"Gizmo", especie:"Hámster", distancia:"3.3 km" },
                {nombre:"Felix", especie:"Pez", distancia:"2.7 km"},
                {nombre:"Buddy", especie:"Tortuga", distancia:"1.2 km"},
                {nombre:"Lola", especie:"Conejo", distancia:"4.5 km" },
                {nombre:"Spike", especie:"Serpiente", distancia:"2.9 km" },
                {nombre:"Ziggy", especie:"Iguana", distancia:"3.8 km"}
            ],
            distanciaE:0,
            mostrarResultados:false,
        }
    },
    methods: {
        buscar() {
            if (this.distanciaE > 0 && this.distanciaE <= 5) {
                this.mostrarResultados = true;
            } else {
                this.mostrarResultados = false;
                alert("No hay mascotas en estos rangos :(");
            }
        }
    },
    computed:{
        mejoresDistancias(){
            let resultado = this.mascotas.filter(mascota => {return parseFloat(mascota.distancia) <= this.distanciaE;});
            return resultado.sort((a, b) => {return parseFloat(a.distancia) - parseFloat(b.distancia);});
        }
    }
});
ap2.mount('#distancia')

const ap3=Vue.createApp({
    data(){
        return{
            mascotas: [
                {nombre:"Chewes", especie:"Perro", peso:15},
                {nombre:"Luna", especie:"Gato", peso:4},
                {nombre:"Max", especie:"Perro", peso:20},
                {nombre:"Mia", especie:"Gato", peso:3.5},
                {nombre:"Rocky", especie:"Iguana", peso:1.2},
                {nombre:"Alitas", especie:"Pájaro", peso:0.5},
                {nombre:"Nemo", especie:"Pez", peso:0.1},
                {nombre:"Bola de Nieve", especie:"Conejo", peso:2.8},
                {nombre:"Torty", especie:"Tortuga", peso:1.8},
                {nombre:"Serpy", especie:"Serpiente", peso:0.3},
                {nombre:"Daisy", especie:"Hámster", peso:0.2},
                {nombre:"Kiki", especie:"Pájaro", peso:0.4},
                {nombre:"Gizmo", especie:"Hámster", peso:0.3},
                {nombre:"Felix", especie:"Pez", peso:0.15},
                {nombre:"Buddy", especie:"Tortuga", peso:2.2},
                {nombre:"Lola", especie:"Conejo", peso:3.1},
                {nombre:"Spike", especie:"Serpiente ", peso:0.45},
                {nombre:"Ziggy ", especie :"Iguana ", peso : 1.5}
            ],
            buscarEspecie:"",
            buscarPeso:"",
        }
    },
    computed:{
        mascotasEncontradas(){
            return this.mascotas.filter((mascota)=>mascota.especie.includes(this.buscarEspecie))
        },
        totalCoincidencias(){
            return this.mascotasEncontradas.length
        }
    }
});
ap3.mount('#buscar')

const ap4=Vue.createApp({
    data(){
        return{
            mascotas: [
                {nombre:"Chewes", especie:"Perro", peso:15},
                {nombre:"Luna", especie:"Gato", peso:4},
                {nombre:"Max", especie:"Perro", peso:20},
                {nombre:"Mia", especie:"Gato", peso:3.5},
                {nombre:"Rocky", especie:"Iguana", peso:1.2},
                {nombre:"Alitas", especie:"Pájaro", peso:0.5},
                {nombre:"Nemo", especie:"Pez", peso:0.1},
                {nombre:"Bola de Nieve", especie:"Conejo", peso:2.8},
                {nombre:"Torty", especie:"Tortuga", peso:1.8},
                {nombre:"Serpy", especie:"Serpiente", peso:0.3},
                {nombre:"Daisy", especie:"Hámster", peso:0.2},
                {nombre:"Kiki", especie:"Pájaro", peso:0.4},
                {nombre:"Gizmo", especie:"Hámster", peso:0.3},
                {nombre:"Felix", especie:"Pez", peso:0.15},
                {nombre:"Buddy", especie:"Tortuga", peso:2.2},
                {nombre:"Lola", especie:"Conejo", peso:3.1},
                {nombre:"Spike", especie:"Serpiente ", peso:0.45},
                {nombre:"Ziggy ", especie :"Iguana ", peso : 1.5}
            ],
            pesoMin:0,
            pesoMax:25,
            pesoBuscado:''
        }
    },
    methods:{
        activarPesoBuscado(){
            this.pesoBuscado= true;
        }
    },
    computed:{
        mascotasEncontradasPeso(){
            return this.mascotas.filter((mascota) => {
                return mascota.peso >= this.pesoMin && mascota.peso <= this.pesoMax;
            });
        },
        totalCoincidencias() {
            return this.mascotasEncontradasPeso.length;
        }
    }
});
ap4.mount('#peso')