<script setup>
import solicitarOrcanebto from '../menu/solicitarOrcanebto.vue';
</script>
<template>
<div class="marketinOn">
    <div class="imgOn"></div>
    <h2>Consultoria de Marketing</h2>
    <p>Estratégia personalizada para o seu negócio</p>
    <hr>
    <h3>200 000kz</h3>
    <h5>$ 240 USD</h5>
    <h5>£ 215 EUR</h5>
<solicitarOrcanebto class="solicitar"/>
</div>

<div class="marketinOn">
    <div class="imgTwo"></div>
   <h2>Consultoria de Marketing</h2>
    <p>Estratégia personalizada para o seu negócio</p>
    <hr>
    <h3>200 000kz</h3>
    <h5>$ 240 USD</h5>
    <h5>£ 215 EUR</h5>
<solicitarOrcanebto class="solicitar"/>
</div>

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
 background-image: url("/public/Imagens/consultoria/photo-1552664730-d307ca884978.jpg");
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

</style>