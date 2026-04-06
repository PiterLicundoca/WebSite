<script setup>
import solicitarOrcanebto from '../menu/solicitarOrcanebto.vue';
import { ref } from 'vue';
const controler = ref(false)
</script>
<template>
<div v-if="controler" class="marketinOn">
    <div class="imgOn"></div>
    <h2>Criação de Sites</h2>
    <p>Sites profissionais e modernos</p>
    <hr>
    <h3>350 000kz</h3>
    <h5>$ 420 USD</h5>
    <h5>£ 380 EUR</h5>
<solicitarOrcanebto class="solicitar"/>
</div>

<div v-if="controler"  class="marketinOn">
    <div class="imgTwo"></div>
     <h2>Criação de Sites</h2>
    <p>Sites profissionais e modernos</p>
    <hr>
    <h3>350 000kz</h3>
    <h5>$ 420 USD</h5>
    <h5>£ 380 EUR</h5>
    <solicitarOrcanebto class="solicitar"/>
</div>
<p v-else >Nenhum serviço encontrado nesta categoria.</p>
</template>
<style scoped>
.marketinOn{
    width: 330px;
    height:300px;
    background-color: transparent;
    border-radius: 15px;
    position: relative;
    box-shadow: 1px 9px 7px 5px rgb(233, 231, 231);
   padding: 185px 20px 0 20px;
p, h5{
    color: rgb(123, 117, 117);
    margin-top: -10px;
    
}
hr{
    color: rgb(120, 117, 123);
}
}
.marketinOn .imgOn, .imgTwo{
 width: 100%;
 height: 180px;
 top: 0;
 left: 0;
 position: absolute;
 background-image: url("/public/Imagens/desenvolvimento/photo-1547658719-da2b51169166.jpg");
 background-repeat: no-repeat;
 background-position: center;
 background-size: cover;
 border-radius: 15px 15px 0 0;
}

.solicitar{
    width: 100%;
    position: absolute;
    bottom: 20px;
   left: 5%;
}
p{
    margin-left:38%;
     color: rgb(123, 117, 117);
}

</style>