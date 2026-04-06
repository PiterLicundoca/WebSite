<script setup>
import LinksRepresentantes from "../menu/linksRepresentantes.vue";
import solicitarOrcanebto from "../menu/solicitarOrcanebto.vue";
</script>
<template>
  <section class="representantes">
    <div class="cardsRepre">
      <div class="cards">
        <div class="marketinOn">
          <div class="imgOn">
            <div class="simblo"></div>
          </div>
          <h3>Paulo Ndala</h3>
          <div class="local">
            <p>Benguela</p>
          </div>
          <p>Gestora de projetos digitais e estrategista de conteúdo</p>
          <div class="contatos">
            <ul>
              <li><i>Tel</i>+244 923 200 300</li>
              <li><i>Email</i>ana@provmark.ao</li>
            </ul>
          </div>
          <LinksRepresentantes class="solicitar" />
        </div>
        <div class="marketinOn">
          <div class="imgTwo">
            <div class="simblo"></div>
          </div>
          <h3>Piter Calandula</h3>
          <div class="local">
            <p>Huíla</p>
          </div>
          <p>Desenvolvedor Web</p>
          <div class="contatos">
            <ul>
              <li><i>Tel</i>+244 936 190 766</li>
              <li><i>Email</i>ana@calandula.ao</li>
            </ul>
          </div>
          <LinksRepresentantes class="solicitar" />
        </div>
        <div class="marketinOn">
          <div class="imgOn">
            <div class="simblo"></div>
          </div>
          <h3>Francisco</h3>
          <div class="local">
            <p>Cubango</p>
          </div>
          <p>Gestora de projetos digitais e estrategista de conteúdo</p>
          <div class="contatos">
            <ul>
              <li><i>Tel</i>+244 923 200 300</li>
              <li><i>Email</i>ana@provmark.ao</li>
            </ul>
          </div>
          <LinksRepresentantes class="solicitar" />
        </div>
        <div class="marketinOn">
          <div class="imgThree">
            <div class="simblo"></div>
          </div>
          <h3>Carlos</h3>
          <div class="local">
            <p>Namibe</p>
          </div>
          <p>Gestor de Tráfego Pago</p>
          <div class="contatos">
            <ul>
              <li><i>Tel</i>+244 923 200 300</li>
              <li><i>Email</i>ana@provmark.ao</li>
            </ul>
          </div>
          <LinksRepresentantes class="solicitar" />
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.representantes {
  width: 100%;
  height: fit-content;
  padding-top: 90px;
  background-color: rgba(247, 243, 243, 0.5);
}
.representantes .cardsRepre {
  width: 100%;
  height: fit-content;
  background-color: white;
  padding: 80px 0px;
  display: flex;
  justify-content: center;
}
.representantes .cardsRepre .cards {
  width: 83.5%;
  height: 100%;
  background-color: transparent;
  display: flex;
  flex-wrap: wrap;
  gap: 50px;
}

.marketinOn {
  width: 330px;
  height: 470px;
  text-align: center;
  background-color: transparent;
  border-radius: 15px;
  position: relative;
  box-shadow: 1px 9px 7px 5px rgb(233, 231, 231);
  padding: 40px 20px 0px 20px;
  p {
    color: rgb(123, 117, 117);
    margin-top: -10px;
  }
}
.marketinOn .local {
  width: 120px;
  height: 35px;
  background-color: rgb(202, 202, 241);
  display: flex;
  justify-self: center;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  border-radius: 20px;
  p {
    margin: 0;
    color: black;
  }
}
.marketinOn .imgOn .simblo, .imgTwo .simblo, .imgThree .simblo {
  width: 35px;
  height: 35px;
  background-color: rgb(244, 166, 76);
  position: absolute;
  right: 0;
  top: 70%;
  justify-self: center;
  border-radius: 50%;
  border: 5px solid white;
  z-index: 99999999999999;
}
.marketinOn .imgOn,
.imgTwo,
.imgThree {
  position: relative;
  border: 4px solid rgb(202, 202, 241);
}
.marketinOn .imgOn {
  width: 130px;
  height: 130px;
  justify-self: center;
  background-image: url("/public/Imagens/socios/paulo.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  border-radius: 50%;
  border: 4px solid rgb(202, 202, 241);
}
.marketinOn .imgTwo {
  width: 130px;
  height: 130px;
  justify-self: center;
  background-image: url("/public/Imagens/socios/piter.png");
  background-repeat: no-repeat;
  background-position: top;
  background-size: cover;
  border-radius: 50%;
}
.marketinOn .imgThree {
  width: 130px;
  height: 130px;
  justify-self: center;
  background-image: url("/public/Imagens/socios/carlos.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  border-radius: 50%;
}
.marketinOn .contatos {
  width: 90%;
  height: fit-content;
  padding: 10px 0;
  border-radius: 10px;
  position: absolute;
  background-color: rgba(239, 239, 243, 0.5);
  bottom: 80px;
}
.marketinOn .contatos ul {
  width: 100%;
  height: 100%;
  text-align: start;
  padding: 0 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.marketinOn .contatos ul li {
  list-style: none;
  color: rgb(91, 85, 85);
  font-size: 14px;
  i {
    margin-right: 10px;
  }
}
</style>
