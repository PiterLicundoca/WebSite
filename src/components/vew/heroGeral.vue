<script setup>
const props = defineProps({
  titulo: String,
  subtitulo: String,
});
</script>
<template>
  <section class="homeGeral">
    <div class="corpo">
      <h1 class="titulo">
        {{ props.titulo }}
      </h1>
      <p>{{ props.subtitulo }}</p>
      <!--  <p class="descricao">
        Somos uma agência de marketing digital angolana com visão global, comprometida em transformar marcas em referências de mercado.
    </p> -->
      <!--  <p class="descricao">
       Presença em todas as 21 províncias de Angola. Encontre o representante mais próximo de si.
    </p> -->
      <!--  <p class="descricao">
   Soluções completas de marketing digital para impulsionar o seu negócio
    </p> -->
    </div>
  </section>
</template>
<style scoped>
.homeGeral {
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  background-color: rgb(57, 57, 194);
  margin-top: 4.5%;
  justify-content: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
.corpo {
  width: 720px;
  height: fit-content;
  background-color: transparent;
  padding: 60px 540px 60px 0px;
  color: white;
}
.homeGeral .corpo .titulo {
  font-size: 45px;
}
.homeGeral .corpo p {
  margin-top: -10px;
  font-size: 18px;
  line-height: 25px;
}
</style>
