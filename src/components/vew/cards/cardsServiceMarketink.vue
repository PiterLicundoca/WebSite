<script setup>
import solicitarOrcanebto from '../menu/solicitarOrcanebto.vue';
</script>
<template>
<div class="marketinOn">
    <div class="imgOn"></div>
    <h2>Tráfego Pago</h2>
    <p>Campanhas de anúncios online para gerar resultados imediatos</p>
    <hr>
    <h3>150 000kz</h3>
    <h5>$ 180 USD</h5>
    <h5>£ 165 EUR</h5>
<solicitarOrcanebto class="solicitar"/>
</div>

<div class="marketinOn">
    <div class="imgTwo"></div>
    <h2>Tráfego Pago</h2>
    <p>Campanhas de anúncios online para gerar resultados imediatos</p>
    <hr>
    <h3>150 000kz</h3>
    <h5>$ 180 USD</h5>
    <h5>£ 165 EUR</h5>
<solicitarOrcanebto class="solicitar"/>
</div>

<div class="marketinOn">
    <div class="imgThree"></div>
    <h2>Tráfego Pago</h2>
    <p>Campanhas de anúncios online para gerar resultados imediatos</p>
    <hr>
    <h3>150 000kz</h3>
    <h5>$ 180 USD</h5>
    <h5>£ 165 EUR</h5>
<solicitarOrcanebto class="solicitar"/>
</div>

<div class="marketinOn">
    <div class="imgFour"></div>
    <h2>Tráfego Pago</h2>
    <p>Campanhas de anúncios online para gerar resultados imediatos</p>
    <hr>
    <h3>150 000kz</h3>
    <h5>$ 180 USD</h5>
    <h5>£ 165 EUR</h5>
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
.marketinOn .imgOn, .imgThree{
 width: 100%;
 height: 180px;
 top: 0;
 left: 0;
 position: absolute;
 background-image: url("/public/Imagens/marketing/photo-1460925895917-afdab827c52f.jpg");
 background-repeat: no-repeat;
 background-position: center;
 background-size: cover;
 border-radius: 15px 15px 0 0;
}
.marketinOn .imgTwo, .imgFour{
 width: 100%;
 height: 180px;
 top: 0;
 left: 0;
 position: absolute;
 background-image: url("/public/Imagens/marketing/photo-1611162617474-5b21e879e113.jpg");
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