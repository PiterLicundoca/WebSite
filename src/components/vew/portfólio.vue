<script setup>
import menuPortfolio from './menu/menuPortfolio.vue';
</script>
<template>
  <section class="protfolio">
 <menuPortfolio/>
  <div class="manProtfolio">

    <p>Projetos em breve. Estamos atualizando nosso portfólio.</p>

  </div>
  </section>
</template>
<style scoped>
 .protfolio{
  width: 100%;
  height: fit-content;
  display: flex;
  padding-bottom: 150px;
  flex-direction: column;
  align-items: center;
  background-color: transparent;
 }
  .protfolio .manProtfolio{
  width: 81.5%;
  height: fit-content;
  margin-top: -120px;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  background-color:transparent;
  align-items: center;
  justify-content: center;
  
  p{
    font-size: 16px;
    color: rgb(123, 117, 117);
  }
 }

</style>