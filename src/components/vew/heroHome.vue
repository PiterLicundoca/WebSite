<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const text1 = 'transformamos'
const text2 = 'marcas em'
const text3 = 'Referência'

const displayText1 = ref('')
const displayText2 = ref('')
const displayText3 = ref('')

let index = 0
let phase = 0
let intervalId
let timeoutId

onMounted(() => {
  intervalId = setInterval(() => {

    if (phase === 0) {
      displayText1.value = text1.slice(0, index + 1)
      index++

      if (index === text1.length) {
        phase = 1
        index = 0
      }
    }

    else if (phase === 1) {
      displayText2.value = text2.slice(0, index + 1)
      index++

      if (index === text2.length) {
        phase = 2
        index = 0
      }
    }

    else if (phase === 2) {
      displayText3.value = text3.slice(0, index + 1)
      index++

      if (index === text3.length) {
        phase = 99 // fase de pausa
        timeoutId = setTimeout(() => {
          phase = 3
          index = text3.length
        }, 1000) 
      }
    }
 
    else if (phase === 3) {
      displayText3.value = text3.slice(0, index - 1)
      index--

      if (index === 0) {
        phase = 4
        index = text2.length
      }
    }

    else if (phase === 4) {
      displayText2.value = text2.slice(0, index - 1)
      index--

      if (index === 0) {
        phase = 5
        index = text1.length
      }
    }

    else if (phase === 5) {
      displayText1.value = text1.slice(0, index - 1)
      index--

      if (index === 0) {
        phase = 0
      }
    }

  }, 120)
})

onUnmounted(() => {
  clearInterval(intervalId)
  clearTimeout(timeoutId)
})
</script>
<template>
<section class="hero">
    <div class="left">
       <div class="mundo">
        <font-awesome-icon icon="globe"/>
         <!-- <font-awesome-icon icon="user" /> --> <h5>De angola para o mundo</h5>
       </div>

       <div class="slogan">
        <h1>{{ displayText1 }} </h1>
        <h1>{{displayText2}}</h1>
        <h1 class="referencia"> {{displayText3}}</h1>
       </div>

       <div class="descricao">
        <p>Agência de marketing digital com presença nacional e visão</p>
        <p>internacional. Representamos em toda as 21 províncias de </p>
        <p>Angola</p>
       </div>

       <div class="orcamento">
           <ul>
            <li class="li1"><RouterLink class="links" to="/contacto">solicitar orçamento</RouterLink> <font-awesome-icon icon="arrow-right" /></li>
            <li class="li2"><RouterLink class="links" to="/servico">ver serviços</RouterLink></li>
           </ul>
       </div>
    </div>
    <div class="rigth">
     <div class="imagehero">
        <img src="/public/Imagens/hero.jpg" alt="">
     </div>
    </div>
</section>
</template>
<style scoped>
.hero{
    width: 100%;
    height: calc(100vh - 0px);
    display: flex;

    justify-content: center;
    background-color: rgb(57, 57, 194);
}
.hero .left,.rigth{
    width: 35%;
    padding-top: 185px;
    height: 83%;
    background-color:transparent;
}

.hero .left .mundo{
    width: 230px;
    height: 40px;
    display: flex;
    gap: 10px;
    font-size: 17px;
    justify-content: center;
    align-items: center;
    background-color: rgb(53, 199, 53);
    border-radius: 20px;
    color: white;
    font-weight: bold;
}
 .hero .left .slogan{
    width: 100%;
    height: 150px;
    padding-top: 10px;
    background-color: transparent;
    text-transform: capitalize;
    line-height: 20px;
    font-weight:900;
    font-size: 29px;
    color: white;
 }
 .referencia{
    color: orangered;
 }

 .hero .left .descricao{
    width: 100%;
    height: 85px;
    padding-top: 5px;
    background-color: transparent;
    line-height: 9px;
    margin-top: 60px;
    color: white;
    font-size: 17px;
 }

 .hero .left .orcamento{
     width: 100%;
     height: 100px;
     margin-top: 0px;
     background-color: transparent;
 }
 .hero .left .orcamento ul{
    padding: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    list-style: none;
    color: white;
 }

   .hero .left .orcamento ul .li1, .li2{
   height: 40px;
   display: flex;
   cursor: pointer;
   border-radius: 8px;
   align-items: center;
   justify-content: center;
   }
  .hero .left .orcamento ul .li1{
    width: 230px;
    background-color: darkgoldenrod;
    text-transform: capitalize;
    gap: 10px;
    color: white;
  }
  .hero .left .orcamento ul .li1:hover{
    background-color:rgb(145, 111, 24) ;
    transition: .4s;
  }

    .hero .left .orcamento ul .li2{
        width: 150px;
        background-color: transparent;
        margin-left: 20px;
        border: 1px white solid;
    }
     .hero .left .orcamento ul .li2:hover{
        background-color: blueviolet;
        transition: .4s;
     }

    .hero .left .orcamento ul .links{
      text-decoration: none;
       color: white;
       font-weight: 300;
  }
  .hero .left .orcamento ul .li2 .links:hover{
  color: black;
  transition: .4s;
  }

  .hero .rigth{
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100px 50px 0 150px;
  }
   .hero .rigth .imagehero, img{
    border-radius: 25px;

   }
  .hero .rigth .imagehero{
    width: 650px;
    height: 400px;
    display: flex;
    align-items: center;
    margin-top: 30px;
     transform: rotate(4deg);
    background-color: darkgoldenrod ;
    background: linear-gradient(to bottom right, rgb(53, 199, 53), rgba(43, 39, 150, 0.93));
  }
  .hero .rigth .imagehero img{
    transform: rotate(-4deg) ;
  }
</style>