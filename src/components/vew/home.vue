<script setup>
import heroHome from "@/components/vew/heroHome.vue";
import { Icon } from "@iconify/vue";
import CardsServiceConsultoria from "./cards/cardsServiceConsultoria.vue";
</script>
<template>
  <heroHome />
  <section class="homem">
    <div class="detalhes">
      <div class="provincias">
        <h1><Icon icon="radix-icons:people" width="48" height="48" /></h1>
        <h2>21</h2>
        <h3>Provincia</h3>
      </div>
      <div class="projectos">
        <h1><Icon icon="lucide:award" width="48" height="48" /></h1>
        <h2>500+</h2>
        <h3>Projectos</h3>
      </div>
      <div class="satisfacao">
        <h1><Icon icon="svg-spinners:wifi-fade" width="24" height="24" /></h1>
        <h2>98%</h2>
        <h3>Satisfação</h3>
      </div>
      <div class="paises">
        <h1>icon</h1>
        <h2>5</h2>
        <h3>Países</h3>
      </div>
    </div>

    <div class="provmark">
      <div class="provabout">
        <h1>Por que escolher a PROVMARK?</h1>
        <p>
          Somos mais que uma agência. Somos parceiros no crescimento do seu
          negócio.
        </p>
      </div>
      <div class="provcard">
        <div class="estrategias">
          <div class="estratgLogo">logo</div>
          <h2 class="estratgTitulo">Estratégia Personalizada</h2>
          <p>
            Cada cliente recebe uma abordagem única baseada em seus objetivos
          </p>
        </div>
        <div class="consultiva">
          <div class="consultivaLogo">logo</div>
          <h2 class="consultivaTitulo">IA Consultiva</h2>
          <p>PROV.AI analisa seu negócio e recomenda as melhores soluções</p>
        </div>
        <div class="presenca">
          <div class="presencaLogo">logo</div>
          <h2 class="presencaTitulo">Presença Nacional</h2>
          <p>Representantes em todas as 21 províncias de Angola</p>
        </div>
      </div>
    </div>

    <div class="servicosEmDestaqui">
      <div class="servcDestaqui">
        <h1>Serviços em Destaque</h1>
        <p>Soluções completas para impulsionar o seu negócio</p>
      </div>
      <div class="cardesService">
        <CardsServiceConsultoria />
      </div>
      <RouterLink to="servico" class="ver"
        >Ver Todos Os Serviços
        <Icon
          icon="streamline-ultimate:arrow-right-bold"
          width="15"
          height="15"
      /></RouterLink>
    </div>
    <div class="pontoNegocio">
      <h2>Pronto para transformar o seu negócio?</h2>
      <p>
        Fale com o nosso consultor virtual PROV.AI ou solicite um orçamento
        personalizado
      </p>
      <div class="orcamento">
        <div class="solicitaron">
          <router-link to="/contacto" class="linkson"
            ><h3>solicitar orçamento</h3></router-link
          >
        </div>
        <div class="solicitartwo">
          <router-link to="/reepresentantes" class="linkstwo"
            ><h3>Encontrar Representantes</h3>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.homem {
  width: 100%;
  height: fit-content;
  background-color: rgba(242, 237, 237, 0.5);
}
.homem .detalhes {
  width: 83.5%;
  height: 320px;
  margin: auto;
  display: flex;
  align-items: center;
  background-color: transparent;
  gap: 1.5%;
}
.homem .detalhes div {
  width: 25%;
  height: 200px;
  background-color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 2px;
  border-radius: 7px;
  box-shadow: 1px 5px 10px rgb(214, 204, 204);
}
.homem .provmark {
  width: 100%;
  height: 300px;
  background-color: white;
  align-items: center;
  padding: 100px 0;
}
.homem .provmark .provabout,
.provcard {
  width: 83.5%;
  margin: auto;
  height: fit-content;
  display: flex;
  background-color: transparent;
  font-family: Arial, Helvetica, sans-serif;
}
.homem .provmark .provabout {
  flex-direction: column;
  align-items: center;
  line-height: 2px;
  gap: 7px;
  margin-bottom: 2%;
  background-color: transparent;
  h1 {
    font-size: 35px;
  }
  p {
    font-size: 20px;
    color: rgb(71, 71, 70);
  }
}
.homem .provmark .provcard {
  height: 90%;
  gap: 1.5%;
  justify-content: center;
  align-items: center;
}
.homem .provmark .provcard .estrategias,
.consultiva,
.presenca {
  width: 33%;
  height: 70%;
  padding: 1.5%;
  border-radius: 7px;
  background-color: white;
  font-family: Arial, Helvetica, sans-serif;
  display: flex;
  flex-direction: column;

  p {
    line-height: 23px;
    margin-top: 0px;
    color: rgb(115, 107, 107);
  }
  box-shadow: 0px 9px 10px 2px rgb(231, 231, 230);
}
.homem .provmark .provcard .estrategias .estratgLogo,
.presenca .presencaLogo,
.consultiva .consultivaLogo {
  width: 60px;
  height: 60px;
  color: white;
  border-radius: 10px;
  background: linear-gradient(
    to bottom right,
    rgba(8, 0, 255, 0.93),
    rgb(53, 199, 53)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 900;
}

.homem .servicosEmDestaqui {
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  background-color: transparent;
  align-items: center;
}
.homem .servicosEmDestaqui .servcDestaqui {
  width: 83.5%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding-top: 55px;
  background-color: transparent;
  align-items: center;
  line-height: 1.5px;
}
.homem .servicosEmDestaqui .servcDestaqui p {
  color: rgb(115, 107, 107);
  font-size: 19px;
  margin-bottom: 60px;
}

.homem .servicosEmDestaqui .cardesService {
  width: 83.5%;
  height: fit-content;
  padding: 20px 0 20px 0;
  background-color: transparent;
  display: flex;
  justify-content: center;
  gap: 30px;
  margin: 0 auto;
}
.homem .pontoNegocio {
  width: 100%;
  height: fit-content;
  background-color: rgba(8, 0, 255, 0.8);
  color: white;
  padding: 85px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1px;
  margin-bottom: 50px;
  justify-content: center;
  h2 {
    font-size: 30px;
    font-weight: 900;
  }
  p {
    font-size: 20px;
    color: rgb(239, 234, 234);
  }
}

.orcamento {
  width: 100%;
  height: 100%;
  background-color: transparent;
  display: flex;
  justify-content: center;
  align-items: end;
  gap: 20px;
}

.orcamento .solicitaron,
.solicitartwo {
  width: auto;
  height: 50px;
  border: 1px solid white;
  margin-top: 25px;
  display: flex;
  color: white;
  justify-content: center;
  align-items: center;
  font-size: 12.5px;
  text-transform: capitalize;
  background-color: transparent;
  border-radius: 7px;
  padding: 0 20px;
  cursor: pointer;
}

.orcamento .solicitaron,
.solicitartwo {
  color: black;
}
.orcamento .solicitartwo {
  background-color: white;
}
.orcamento .solicitaron:hover {
  background-color: rgb(247, 242, 242);
  transition: .5s;
  .linkson {
    color: blue;
  }
}
.orcamento .solicitartwo:hover {
  background-color: transparent;
  transition: 0.5s;
  .linkstwo {
    color: black;
  }
}
.orcamento .solicitaron .linkson {
  text-decoration: none;
  color: rgb(53, 199, 53);
}

.orcamento .solicitartwo .linkstwo {
  text-decoration: none;
  color: blue;
}

.ver {
  padding: 15px 30px;
  margin: 10px 0 70px 0;
  display: flex;
  align-items: center;
  font-weight: 500;
  gap: 20px;
  border-radius: 10px;
  text-decoration: none;
  background-color: rgba(8, 0, 255, 0.8);
  color: white;
}
</style>
