<script setup>
import { ref } from 'vue';
import heroGeral from './vew/heroGeral.vue';
const ativo = ref(false)
const tituloGeral = ref('')
const subtituloGeral = ref('')

function sobre(){
     ativo.value = true
    tituloGeral.value = 'Sobre a PROVMARK'
    subtituloGeral.value = 'Somos uma agência de marketing digital angolana com visão global, comprometida em transformar marcas em referências de mercado.'  
}

function servico(){
    ativo.value = true
    tituloGeral.value = 'Nossos Serviços'
    subtituloGeral.value = 'Soluções completas de marketing digital para impulsionar o seu negócio'
}
function desfazer(){
    ativo.value = false
    tituloGeral.value = ''
    subtituloGeral.value = ''

}
function portfolio(){
    ativo.value= true
    tituloGeral.value = 'Nosso Portfólio'
    subtituloGeral.value = 'Conheça alguns dos projetos que transformaram negócios e marcas'
}
function blog(){
    ativo.value= true
    tituloGeral.value = 'Blog PROVMARK'
    subtituloGeral.value = 'Insights, dicas e tendências de marketing digital'
}
function representantes(){
    ativo.value= true
    tituloGeral.value = 'Nossos Representantes'
    subtituloGeral.value = 'Presença em todas as 21 províncias de Angola. Encontre o representante mais próximo de si.'
}
function contacto(){
    ativo.value= true
    tituloGeral.value = 'Entre em Contacto'
    subtituloGeral.value = 'Estamos prontos para transformar o seu negócio. Fale connosco hoje mesmo.'
}



</script>
<template>
<header>
    <div class="logo">
        <div class="pm">
          <h1>pm</h1>
        </div>
        <div class="provmark">
         <h2>provmark</h2>
         <p>marketing digital</p>
        </div>
    </div>
    <nav>
        <ul>
            <li ><RouterLink to="/" class="links" @click="desfazer">início</RouterLink></li>
            <li ><RouterLink to="sobre" class="links" @click="sobre">sobre nós</RouterLink></li>
            <li ><RouterLink to="/servico" class="links" @click="servico">serviços </RouterLink></li>
            <li><RouterLink to="/protfolio" class="links" @click="portfolio" >protfólio</RouterLink></li>
            <li><RouterLink to="/blog" class="links" @click="blog">blog</RouterLink></li>
            <li><RouterLink to="/reepresentantes" class="links" @click="representantes">representantes</RouterLink></li>
            <li><RouterLink to="/contacto" class="links" @click="contacto">contactos</RouterLink></li>
        </ul>
    </nav>
    <div class="orcamento">
        <div class="solicitar">
            <h3><RouterLink to="/contacto">solicitar orçamento</RouterLink> </h3>
        </div>
    </div>
</header>
<heroGeral v-if="ativo"  :titulo="tituloGeral"
 :subtitulo="subtituloGeral"
/>
</template>
<style scoped>
header nav ul li .links.router-link-active{
    background-color:  rgb(57, 57, 194);
    
    color: white;
}
   header{
    width: 100%;
    height: 80px;
    display: flex;
    margin: 0 auto;
    background-color: white;
    color: white;
    align-items: center;
    gap: 10px;
    position: fixed;
    justify-content: center;
    top: 0;
    z-index: 99999999999;
    
   }
   header .logo{
   width: 20%;
   height: 100%;
   display: flex;
   background-color: transparent;
   }
   header .logo{
    margin: 0;
    gap: 7px;
    cursor: pointer;
    }
   header .logo .pm, .provmark{
     
     align-self: center;
    }
   header .logo .pm{
    width: 50px;
    height: 50px;
    border-radius: 10px;
    background: linear-gradient(to bottom right, rgba(8, 0, 255, 0.93), rgb(53, 199, 53));
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: uppercase;
    font-size: 10px;
   }

   header .logo .provmark{
    line-height: 0px;
    width: 150px;
    height: 45px;
    padding-top: 0px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-color: transparent;
    color: black;
   }
    header .logo .provmark h2{
        margin-top: -50;
        text-transform: uppercase;
        font-size: 23px;
    }
    header .logo .provmark p{
    margin-top: 1px;
    text-transform:capitalize;
    font-size: 9px;
    letter-spacing: 2px;
    }
    header nav{
        width: 47.5%;
        height: 100%;
        display: flex;
        align-items: center; 
        background-color: transparent;
    }
    header nav ul{
        width: 95%;
        height: 90%;
        background-color: transparent;
        display: flex;
        align-items: center;
        list-style: none;
        gap: 10px;
        font-size: 14px;
        color: black;
    }
    header nav ul li .links{
        text-decoration: none;
        text-transform: capitalize;
         height: 30px;
        padding: 1px 12px;
        display: flex;
        color: black;
        align-items: center;
        border-radius: 10px;
    }
    header nav ul li{
        height: 30px;
        display: flex;
        align-items: center;
        background-color: transparent;
        border-radius: 10px;
        cursor: pointer;
        color: black;
    }
     header .orcamento {
        background-color:transparent;
        width: 15%;
        height: 100%;
        display:flex;
        align-items: center;
      justify-content: center;
       
     }
     header .orcamento .solicitar{
        width: 80%;
        height: 40px;
        display: flex;
        background-color: rgb(53, 199, 53);
        color: white;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-size: 12px;
        border-radius: 10px;
        text-transform: capitalize;
     }
     header nav ul li:hover{
        background-color: rgb(236, 236, 241);
        transition: 0.6s;
     }
     header nav ul li::backdrop{
        background-color: rgb(4, 4, 122);
        transition: 0.8s;
     }
   
</style>