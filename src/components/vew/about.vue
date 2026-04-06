<script setup>
</script>
<template>
  <section class="aboute">

    <div class="historia">
      <div class="hist">
        <h1>Nossa História</h1>
        <p>
          A PROVMARK nasceu da visão de criar uma agência de marketing digital
          verdadeiramente nacional, com representação em todas as províncias de
          Angola.
        </p>
        <p>
          Fundada por Thall Paulo, a agência rapidamente se estabeleceu como
          referência em marketing digital, combinando expertise técnica,
          criatividade e uma compreensão profunda do mercado angolano.
        </p>
        <p>
          Hoje, somos mais de 21 representantes espalhados por todas as
          províncias, trabalhando em sinergia para oferecer as melhores soluções
          de marketing digital aos nossos clientes.
        </p>
        <p>
          Nossa missão vai além das fronteiras nacionais - estamos preparados
          para atender clientes em qualquer parte do mundo, sempre mantendo a
          qualidade e proximidade que nos tornaram referência.
        </p>
      </div>
      <div class="img">
        <div class="imagem"></div>
      </div>
    </div>

    <div class="nossoPilar">
      <h1>Nossos Pilares</h1>

      <!--Nossos Pilares-->

      <div class="pilares">
        <div class="missao">
          <div class="missaoLogo">Logo</div>
          <h2>Missão</h2>
          <p>
            Transformar marcas em referências através de estratégias de
            marketing digital inovadoras e eficazes, impulsionando o crescimento
            dos nossos clientes em Angola e no mundo.
          </p>
        </div>
        <div class="visao">
          <div class="visaoLogo">Logo</div>
          <h2>Visão</h2>
          <p>
            Ser a agência de marketing digital líder em Angola, reconhecida pela
            excelência, inovação e resultados comprovados, expandindo nossa
            presença para mercados internacionais.
          </p>
        </div>
        <div class="valores">
          <div class="valoresLogo">Logo</div>
          <h2>Valores</h2>
          <p>
            Excelência, Inovação, Transparência, Compromisso com Resultados,
            Proximidade Humana e Crescimento Sustentável.
          </p>
        </div>
      </div>
    </div>

    <div class="nossaEquipa">
      <h1>Nossa Equipa Principal</h1>
      <p class="profissionais">Profissionais dedicados a fazer a diferença</p>
      <div class="socios">
        <div class="socioPaulo">
          <div class="imgSocioPaulo"></div>
          <h2 class="paulo">Paulo</h2>
          <p>CEO e Fundador</p>
        </div>
        <div class="socioNana">
          <div class="imgSocioNana"></div>
          <h2 class="nana">Nana</h2>
          <p>Gerente de Projeto</p>
        </div>
        <div class="socioCarlos">
          <div class="imgSocioCarlos"></div>
          <h2 class="carlos">Carlos</h2>
          <p>Gestor de Tráfego Pago</p>
        </div>
        <div class="socioPiter">
          <div class="imgSocioPiter"></div>
          <h2 class="piter">Píter Calandula</h2>
          <p>Programador Web</p>
        </div>
      </div>
    </div>
    <div class="todasProvincias">
      <h1>LOGO</h1>
      <h1>Presença em Todas as 21 Províncias</h1>
      <p>
        Onde quer que esteja em Angola, temos um representante PROVMARK pronto
        para atendê-lo com a mesma qualidade e profissionalismo.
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
        <div class="Zaire">Zaire</div>
        <div class="kwanzaNorte">Kwanza Norte</div>
        <div class="kwanzaSul">Kwanza Sul</div>
        <div class="cubango">Cubango</div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.aboute {
  width: 100%;
  height: fit-content;
  background-color: rgba(242, 237, 237, 0.5);
  padding-bottom: 60px;
}

.aboute .historia {
  width: 100%;
  height: fit-content;
  margin-top: -22px;
  display: flex;
  justify-content: center;
  background-color: white;
  margin-bottom: 30px;
}

.aboute .historia .hist,
.img {
  width: 39.9%;
  height: 600px;
  background-color: transparent;
  padding: 0 30px;
  p {
    font-size: 16px;
    text-align: justify;
    line-height: 25px;
  }
  h1 {
    margin-top: 80px;
    font-size: 2.2rem;
  }
}
.aboute .historia .img {
  display: flex;

  align-items: center;
  justify-content: center;
}

.aboute .historia .img .imagem {
  width: 90%;
  height: 70%;
  background-image: url("/public/Imagens/historia.jpg");
  background-color: blue;
  background-position: center;
  background-size: cover;
  border-radius: 20px;
}

.aboute .nossoPilar {
  width: 100%;
  height: 450px;
  background-color: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 2px;
  h1 {
    font-size: 35px;
    margin: 30px 0px -30px 0px;
  }
}
.aboute .nossoPilar .pilares {
  width: 83.5%;
  height: 100%;
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
}
.aboute .nossoPilar .pilares .missao,
.visao,
.valores {
  width: 30%;
  height: 240px;
  padding: 25px;
  border-radius: 7px;
  background-color: white;
  display: flex;
  flex-direction: column;
  box-shadow: 1px 9px 9px 2px rgb(233, 231, 231);
  p {
    line-height: 23px;
    color: rgb(108, 104, 104);
  }
}

.missaoLogo,
.visaoLogo,
.valoresLogo {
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
  margin-bottom: 20px;
}

.aboute .nossaEquipa {
  width: 100%;
  height: 550px;
  padding-top: 45px;
  background-color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.aboute .nossaEquipa .profissionais {
  font-size: 21px;
  margin-top: -2px;
  color: rgb(108, 104, 104);
}
.aboute .nossaEquipa .socios {
  width: 83.5%;
  height: 100%;
  background-color: transparent;
  display: flex;
  align-items: center;
  gap: 30px;
}
.aboute .nossaEquipa .socios .socioPaulo,
.socioNana,
.socioCarlos,
.socioPiter {
  width: 30%;
  height: 70%;
  border-radius: 7px;
  display: flex;
  line-height: 13px;
  padding-top: 20px;
  flex-direction: column;
  align-items: center;
  background-color: white;
  box-shadow: 1px 9px 9px 2px rgb(233, 231, 231);
  p {
    color: rgb(244, 115, 2);
    font-size: 17px;
  }
}
.aboute .nossaEquipa .socios .imgSocioPaulo,
.imgSocioNana,
.imgSocioCarlos,
.imgSocioPiter {
  width: 130px;
  height: 135px;
  border-radius: 50%;
  background-color: transparent;
  background-position: top;
  background-repeat: no-repeat;
  background-size: cover;
  border: 4px solid rgb(51, 103, 192);
}
.aboute .nossaEquipa .socios .imgSocioPaulo {
  background-image: url("/public/Imagens/socios/paulo.png");
}
.aboute .nossaEquipa .socios .imgSocioPiter {
  background-image: url("/public/Imagens/socios/piter.png");
}
.aboute .nossaEquipa .socios .imgSocioNana {
  background-image: url("/public/Imagens/socios/nana.jpg");
}
.aboute .nossaEquipa .socios .imgSocioCarlos {
  background-image: url("/public/Imagens/socios/carlos.jpg");
}
.todasProvincias{
  width: 100%;
  height: 500px;
  color: white;
  display: flex;
  padding-top: 80px;
  line-height: 4px;
  align-items: center;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(
    to right,
    rgba(8, 0, 255, 0.93),
    rgb(244, 115, 2)
  );
}
 .todasProvincias .provincias{
width: 68.5%;
height: 50%;
display: flex;
gap: 15px;
justify-content: center;
flex-wrap: wrap;
margin-top: 40px;
background-color: transparent;
}
.todasProvincias .provincias div{
  width: 120Px;
  height: 10px;
  padding: 15px;
  display: flex;
  display: flex;
  justify-content: center;
  line-height: 3px;
  align-items: center;
  background-color: rgba(239, 234, 234, .2);
  border-radius: 7px;
  color: white;
  margin-top: 2px;
  font-weight: 550;
}
</style>
