<script setup>
/*
import { onMounted, ref } from 'vue';
let veto = ref([])
onMounted(async ()=>{
const resposta = await fetch('https://jsonplaceholder.typicode.com/posts')
const dados = await resposta.json()
 veto.value = dados
}) */
</script>
<template>
<section class="blog">
<div class="blogs">
<p>Artigos em breve. Fique atento às nossas publicações!</p>
</div>
</section>
    
   
</template>
<style scoped>
.blog{
  width: 100%;
  height: 300px;
  background-color: rgba(247, 243, 243, .3);
  margin-bottom: -21px;
}
.blog .blogs{
 width: 83.5%;
 height: 83%;
 padding-top: 50px;
 display: flex;
 justify-content: center;
 margin: 0 auto;
 background-color: transparent;
 p{
  font-size: 23px;
  color: rgb(113, 109, 109);
 }
}

</style>