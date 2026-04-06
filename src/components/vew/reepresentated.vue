<script setup>
import CardsRepresentantes from "./cards/cardsRepresentantes.vue";
import FooterRepresentantes from "./footerPagin/footerRepresentantes.vue";
import { Icon } from "@iconify/vue";
import heroGeral from "./heroGeral.vue";
</script>
<template>
  <section class="representantes">
    <div class="todasProvincias">
      <h1><Icon icon="meteor-icons:location-dot" width="58" height="58" color="blue" /></h1>
      <h1>21 Províncias, 21 Representantes</h1>
      <p>
        A PROVMARK tem representação em todas as províncias de Angola,
        garantindo atendimento personalizado e próximo onde quer que esteja.
      </p>
      <div class="provincias">
        <div class="luanda">Luanda</div>
        <div class="huila">Huíla</div>
        <div class="benguela">Benguela</div>
        <div class="namibe">Namibe</div>
        <div class="cumene">Cunene</div>
        <div class="bie">Bié</div>
        <div class="cabinda">Cabinda</div>
        <div class="cuandoCubango">Cuando</div>
        <div class="cuanzaNorte">Cuanza Norte</div>
        <div class="cuanzaSul">Cuanza Sul</div>
        <div class="huambo">Huambo</div>
        <div class="lundaNorte">Lunda Norte</div>
        <div class="lundaSul">Lunda Sul</div>
        <div class="malaje">Malanje</div>
        <div class="moxico">Moxico</div>
        <div class="uige">Uíge</div>
        <div class="uige">Uíge</div>
        <div class="Zaire">Zaire</div>
        <div class="kwanzaNorte">Kwanza Norte</div>
        <div class="kwanzaSul">Kwanza Sul</div>
        <div class="cubango">Cubango</div>
      </div>
    </div>
    <CardsRepresentantes />
    <FooterRepresentantes />
  </section>
</template>
<style scoped>
.representantes {
background-color: rgba(242, 237, 237, 0.5);
  padding-top: 50px;
}
.todasProvincias {
  width: 83.5%;
  height: 400px;
  color: black;
  display: flex;
  border-radius: 30px;
  box-shadow: 1px 9px 12px 5px rgb(233, 231, 231);
  justify-self: center;
  padding-top: 50px;
  line-height: 4px;
  align-items: center;
  flex-direction: column;
  align-items: center;
  margin-top: 0px;
  background: white;
  p{
    color: rgb(106, 92, 92);
    font-size: 15px;
    justify-self: center;
  }
}
.todasProvincias .provincias {
  width: 90.5%;
  height: 45%;
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap:wrap;
  margin-top: 40px;
  background-color: transparent;
}
.todasProvincias .provincias div {
  width: 120px;
  height: 10px;
  padding: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(202, 202, 241, .4);
  border-radius: 7px;
  color: rgba(17, 10, 90, 0.7);
  font-weight: 50px;
}
</style>
