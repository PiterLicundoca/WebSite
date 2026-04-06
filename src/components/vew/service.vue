<script setup>
import cardsServiceProjetos from "./cards/cardsServiceProjetos.vue";
import cardsMarketink from "./cards/cardsServiceMarketink.vue";
import CardsServiceDevelope from "./cards/cardsServiceDevelope.vue";
import CardsServiceConsultoria from "./cards/cardsServiceConsultoria.vue";
import CardsServiceProdução from "./cards/cardsServiceProdução.vue";
import { ref } from "vue";
import CardsServiceFormação from "./cards/cardsServiceFormação.vue";
import FooterService from "./footerPagin/footerService.vue";
import { faL } from "@fortawesome/free-solid-svg-icons";
const todos = ref(true);
const marketing = ref(true);
const marketingActive = ref(false);
const projeto = ref(true);
const projetoActive = ref(false);
const devolop = ref(true);
const devolopActive = ref(false);
const consultoria = ref(true);
const consultoriaActive = ref(false);
const formacao = ref(false);
const formacaoActive = ref(false);
const producao = ref(true);
const producaoActive = ref(false);

function todosCardes() {
  todos.value = true;
  marketingActive.value = false;
  marketing.value = true;
  projeto.value = true;
  projetoActive.value = false;
  devolop.value = true;
  devolopActive.value = false;
  consultoria.value = true;
  consultoriaActive.value = false;
  formacao.value = false;
  formacaoActive.value = false;
  producao.value = true;
  producaoActive.value = false;
}
function cardMarketing() {
  marketing.value = true;
  marketingActive.value = true;
  todos.value = false;
  projeto.value = false;
  projetoActive.value = false;
  devolop.value = false;
  devolopActive.value = false;
  consultoria.value = false;
  consultoriaActive.value = false;
  formacao.value = false;
  formacaoActive.value = false;
  producao.value = false;
  producaoActive.value = false;
}
function cardProjetos() {
  projeto.value = true;
  projetoActive.value = true;
  marketing.value = false;
  marketingActive.value = false;
  todos.value = false;
  devolop.value = false;
  devolopActive.value = false;
  consultoria.value = false;
  consultoriaActive.value = false;
  formacao.value = false;
  formacaoActive.value = false;
  producao.value = false;
  producaoActive.value = false;
}
function cardDevelop() {
  todos.value = false;
  projeto.value = false;
  projetoActive.value = false;
  marketing.value = false;
  marketingActive.value = false;
  devolop.value = true;
  devolopActive.value = true;
  consultoria.value = false;
  consultoriaActive.value = false;
  formacao.value = false;
  formacaoActive.value = false;
  producao.value = false;
  producaoActive.value = false;
}
function cardConsultoria() {
  todos.value = false;
  projeto.value = false;
  projetoActive.value = false;
  marketing.value = false;
  marketingActive.value = false;
  devolop.value = false;
  devolopActive.value = false;
  consultoria.value = true;
  consultoriaActive.value = true;
  formacao.value = false;
  formacaoActive.value = false;
  producao.value = false;
  producaoActive.value = false;
}
function cardProdução() {
  todos.value = false;
  projeto.value = false;
  projetoActive.value = false;
  marketing.value = false;
  marketingActive.value = false;
  devolop.value = false;
  devolopActive.value = false;
  consultoria.value = false;
  consultoriaActive.value = false;
  formacao.value = false;
  formacaoActive.value = false;
  producao.value = true;
  producaoActive.value = true;
}
function cardFormacao() {
  todos.value = false;
  projeto.value = false;
  projetoActive.value = false;
  marketing.value = false;
  marketingActive.value = false;
  devolop.value = false;
  devolopActive.value = false;
  consultoria.value = false;
  consultoriaActive.value = false;
  formacao.value = true;
  formacaoActive.value = true;
  producao.value = false;
  producaoActive.value = false;
}
</script>
<template>
  <section class="service">
    <nav>
      <ul>
        <li @click="todosCardes" :class="{ linkactive: todos }">Todos</li>
        <li @click="cardMarketing" :class="{ linkactive: marketingActive }">
          Marketing Digital
        </li>
        <li @click="cardProjetos" :class="{ linkactive: projetoActive }">
          Projecto
        </li>
        <li @click="cardDevelop" :class="{ linkactive: devolopActive }">
          Desenvolvimento
        </li>
        <li @click="cardConsultoria" :class="{ linkactive: consultoriaActive }">
          Consultoria
        </li>
        <li @click="cardFormacao" :class="{linkactive:formacaoActive}">Formação</li>
        <li @click="cardProdução" :class="{ linkactive: producaoActive }">
          Produção
        </li>
      </ul>
    </nav>

    <div class="manService">
      <cardsServiceProjetos v-if="projeto" />
      <cardsMarketink v-if="marketing" />
      <CardsServiceDevelope v-if="devolop" />
      <CardsServiceConsultoria v-if="consultoria" />
      <CardsServiceFormação v-if="formacao" />
      <CardsServiceProdução v-if="producao" />
    </div>
    <FooterService/>
   <!--  <div class="footerService">
      <h1>Não encontrou o que procura?</h1>
      <p>Entre em contato connosco para soluções personalizadas</p>
      <RouterLink to="/contacto" class="btnFalarConosco">
        Falar com Consultor</RouterLink
      >
    </div> -->
  </section>
</template>
<style scoped>
.service {
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: transparent;
}

.linkactive {
  background-color: rgb(57, 57, 194);
  color: white;
}
nav {
  width: 100%;
  height: 200px;
  margin: 5% 0 0 0;
  background-color: transparent;
  color: black;
  display: flex;
  justify-items: center;
}

nav ul {
  width: 78.5%;
  height: 50px;
  display: flex;
  gap: 40px;
  align-items: center;
  background-color: rgba(242, 237, 237, 0.5);
  margin: 0px auto;
  justify-content: center;
  border-radius: 15px;
}

nav ul li {
  text-decoration: none;
  cursor: pointer;
  list-style: none;
  padding: 11px 12px;
  border-radius: 10px;
  color: black;
}

.manService {
  width: 81.5%;
  height: fit-content;
  display: flex;
  flex-flow: wrap;
  gap: 30px;
  margin-top: -100px;
  background-color: transparent;
}

.footerService {
  width: 100%;
  height: 350px;
  margin: 70px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  line-height: 5px;
  background-color: rgba(242, 237, 237, 0.5);
  p {
    color: rgb(78, 77, 77);
  }
}

.btnFalarConosco {
  padding: 20px 25px;
  background-color: blue;
  border-radius: 10px;
  margin-top: 30px;
  color: white;
  font-size: 12.5px;
  text-decoration: none;
  font-weight: 900;
}
</style>
