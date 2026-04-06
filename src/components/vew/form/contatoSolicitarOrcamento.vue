<script setup>
import { Icon } from "@iconify/vue";
import { ref } from "vue";
const opcoesProv = ref(false);
const opcao = ref(false);

const tipoDeOpcoesProv = ref("Selecionar Província");
const tipoDeOpcao = ref("Selecionar Serviço");
const provinciaAll = ref([
  "Luanda",
  "Benguela",
  "Kwanza Sul",
  "Kwanza Norte",
  "Lunda Norte",
  "Lunda Sul",
  "Malanje",
  "Huíla",
  "Moxico",
  "Namibe",
  "Cuando",
  "Cubango",
  "Cunene",
  "Bié",
  "Huambo",
  "Uíge",
  "Zaire",
  "Cabinda",
]);
const opcoesAll = ref([
  "Tráfego Pago",
  "Design Gráfico",
  "Criação de Site",
  "Consultoria",
  "Media Social",
  "Produção de Vídeo",
  "Formação",
]);

function verOpcoesProv() {
  opcoesProv.value = !opcoesProv.value;
}
function listOpcoesProv(itm) {
  tipoDeOpcoesProv.value = itm;
  opcoesProv.value = false;
}

function verOpcoes() {
  opcao.value = !opcao.value;
}
function listOpcoes(valor) {
  tipoDeOpcao.value = valor;
  opcao.value = false;
}
</script>

<template>
  <section class="orcamento">
    <div class="forms">
      <div class="formLeft">
        <div>
          <h1 class="local">
            <Icon icon="pajamas:location-dot" width="35" height="35" />
          </h1>
          <h2>Localização</h2>
          <h5>Luanda, Angola</h5>
          <h5>Sede Central PROVMARK</h5>
        </div>
        <div>
          <h1 class="tel">
            <Icon icon="healthicons:phone-outline" width="35" height="35" />
          </h1>
          <h2>Telefone</h2>
          <h5>Luanda, Angola</h5>
          <h5>Sede Central PROVMARK</h5>
        </div>
        <div>
          <h1 class="email">
            <Icon icon="mdi-light:email" width="35" height="35" />
          </h1>
          <h2>E-mail</h2>
          <h5>Luanda, Angola</h5>
          <h5>Sede Central PROVMARK</h5>
        </div>
      </div>
      <div class="formRight">
        <h2>Solicitar Orçamento</h2>
        <p>Preencha o formulário e entraremos em contacto em breve</p>
        <div class="todosformularios">
          <form class="formularios" action="#">
            <div class="camposLeft">
              <label for="nome">Nome Completo*</label>
              <input type="text" name="nomeCompleto" id="nome" placeholder="Seu Nome" required />
              <label for="tel">Telefone</label>
              <input
                type="tel"
                name="telefone"
                id="tel"
                placeholder="+244 930 000 000"
                required
              />
              <label for="provin">Província*</label>
              <div @click="verOpcoesProv" class="selectProvincias">
               
                <div class="topoProvincias">
                  <p>{{ tipoDeOpcoesProv }}</p>
                </div>

                <ul v-if="opcoesProv" class="opcoesProvince">
                  <li @click.stop="listOpcoesProv(lista)" v-for="lista in provinciaAll" :key="lista">
                    <Icon
                      class="icOption"
                      icon="cuida:check-outline"
                      width="15"
                      height="15"
                    />
                    {{ lista }}
                  </li>
                </ul>
              </div>
            </div>
            <div class="camporright">
              <label for="email">E-mail*</label>
              <input
                type="email"
                name="Email"
                id="email"
                placeholder="seu@gmail.com"
              />
              <label for="empre">Empresa*</label>
              <input
                type="text"
                name="empresa"
                id="empre"
                placeholder="Nome da Empresa"
              />
              <label for="serv">Serviço de Interesse*</label>
              <div class="servicos">
                <div class="topServico" @click="verOpcoes">
                  <p>{{ tipoDeOpcao }}</p>
                  <Icon
                    icon="cuida:caret-down-outline"
                    width="15"
                    height="15"
                    class="icnSelect"
                  />
                </div>
                <ul v-if="opcao" class="opcoes">
                  <li @click="listOpcoes(items)" v-for="items in opcoesAll">
                    <Icon
                      class="icOption"
                      icon="cuida:check-outline"
                      width="15"
                      height="15"
                    />{{ items }}
                  </li>
                </ul>
              </div>
            </div>
            <div class="mensagem">
              <label for="sms">Mensagem</label>
              <textarea
                name="mensagem"
                id="sms"
                placeholder="Conte-no sobre o seu Projeto..."
              ></textarea>
            </div>
            <button>
              Enviar Mensagem
              <Icon icon="ion:paper-plane-outline" width="24" height="24" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.orcamento {
  width: 100%;
  height: 670px;
  padding: 80px 0;
  background-color: white;
}
.orcamento .forms {
  width: 83.5%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  gap: 30px;

  background-color: white;
}
.orcamento .forms .formLeft {
  width: 26%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
  background-color: white;
}
.orcamento .forms .formLeft div {
  width: 93%;
  height: 180px;
  padding: 5px 0 0 30px;
  line-height: 5px;
  box-shadow: 1px 6px 7px 0px rgb(233, 231, 231);
  background-color: transparent;
  border-radius: 10px;
  h1 {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 10px;
  }
  h5 {
    color: rgb(123, 117, 117);
    font-weight: normal;
    font-size: 15px;
  }
}
.orcamento .forms .formLeft div .local {
  background-color: rgba(202, 202, 241, 0.4);
  color: rgba(19, 19, 208, 0.6);
}
.orcamento .forms .formLeft div .tel {
  background-color: rgba(181, 245, 168, 0.4);
  color: rgba(69, 77, 67, 0.6);
}
.orcamento .forms .formLeft div .email {
  background-color: rgba(181, 245, 168, 0.8);
  color: rgba(69, 77, 67, 0.6);
}
.orcamento .forms .formRight {
  width: 70%;
  height: 85%;
  padding: 0px 40px;
  border-radius: 10px;
  box-shadow: 0px 6px 7px 3px rgb(233, 231, 231);
  background-color: white;
  p {
    color: rgb(123, 117, 117);
    margin-top: -10px;
  }
}
.orcamento .forms .formRight .todosformularios {
  width: 100%;
  height: 28rem;
  background-color: transparent;
}
.orcamento .forms .formRight .todosformularios .formularios {
  width: 100%;
  height: 100%;
  display: flex;
  gap: 5%;
  flex-wrap: wrap;
}
.orcamento .forms .formRight .todosformularios .formularios .camposLeft,
.camporright {
  width: 46%;
  height: fit-content;
  background-color: transparent;
  display: flex;
  flex-direction: column;
  padding-top: 10px;
  line-height: 28px;
  input,
  select {
    width: 97.7%;
    height: 2.5rem;
    margin-bottom: 0.8rem;
    border-radius: 7px;
    border: 1px solid rgb(216, 211, 211);
    padding-left: 10px;
  }
  label {
    font-size: 16px;
    color: black;
    font-weight: 500;
  }
  select {
    height: 2.9rem;
    width: 99.6%;
  }
}

.orcamento
  .forms
  .formRight
  .todosformularios
  .formularios
  .camporright
  .servicos,
.selectProvincias {
  width: 100%;
  height: fit-content;
  margin-top: 0px;
  background-color: transparent;
  position: relative;
}
.orcamento
  .forms
  .formRight
  .todosformularios
  .formularios
  .camporright
  .servicos
  .topServico,
.selectProvincias .topoProvincias {
  width: 96%;
  height: 46px;
  border: 1px solid rgb(216, 211, 211);
  padding: 0px 10px 0 10px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  p {
    margin-top: 15px;
  }
}
.orcamento
  .forms
  .formRight
  .todosformularios
  .formularios
  .camporright
  .servicos
  .opcoes,
.selectProvincias .opcoesProvince {
  position: absolute;
  width: 99%;
  top: 47px;
  padding: 5px 5px;
  height: 140px;
  overflow-y: auto;
  margin-top: 4px;
  border-radius: 10px;
  background-color: white;
  translate: inherit;
  box-shadow: 1px 4px 7px 1px rgb(233, 231, 231);
  list-style: none;
  li {
    cursor: pointer;
  }
  .icOption {
    margin-right: 5px;
  }
}
.orcamento
  .forms
  .formRight
  .todosformularios
  .formularios
  .camposLeft
  .selectProvincias
  .opcoesProvince {
  height: 250px;
}
.orcamento
  .forms
  .formRight
  .todosformularios
  .formularios
  .camporright
  .servicos
  .opcoes
  li:hover,
.selectProvincias .opcoesProvince li:hover {
  background-color: rgba(250, 235, 215, 0.5);
}
.orcamento .forms .formRight .todosformularios .formularios .mensagem {
  width: 100%;
  height: 150px;
  background-color: transparent;
  display: flex;
  margin-top: -25px;
  flex-direction: column;
  line-height: 35px;
  textarea {
    width: 96%;
    height: 90px;
    resize: none;
    border-radius: 7px;
    border: 1px solid rgb(216, 211, 211);
    padding: 10px;
  }
}
.orcamento .forms .formRight .todosformularios .formularios button {
  width: 97%;
  padding: 5px 0;
  background-color: rgb(213, 155, 9);
  margin-top: -10px;
  justify-self: center;
  align-items: center;
  font-size: 17px;
  color: white;
  border-radius: 7px;
  border: 1px solid rgb(216, 211, 211);
}
</style>
