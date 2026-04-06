
<script setup>

</script>
<template>
   <footer>
  <section class="onsection">
    <div class="logofooter">
       <div class="logo">
          <div class="pm">
            <h1>pm</h1>
          </div>
          <div class="provmark">
           <h2>provmark</h2>
           <p>marketing digital</p>
          </div>
       </div>
       <p>Transformamos marcas em referências de Angola para o mundo</p>
       <p>Representantes em todas as 21 provincias</p>
    </div>

    <div class="linksrapido">
        <ul>
            <li><h2>links rápidos</h2></li>
            <li><RouterLink to="sobre" class="links">sobre nós</RouterLink></li>
            <li><RouterLink to="protfolio" class="links">serviços </RouterLink></li>
            <li><RouterLink to="/" class="links">protfólio</RouterLink></li>
            <li><RouterLink to="/" class="links">representantes</RouterLink></li>
        </ul>
    </div>

    <div class="contacto">
    
     <ul>
        <li> <h2>contacto</h2></li>
        <li>luanda angola</li>
        <li>info@provmark.ao</li>
        <li>+244 923 456789</li>
        <li> </li>
     </ul>

    </div>
  </section>
  <section class="twosection">
    <p>©2026 PROVMARK. Todos os direitos reservados</p>
  </section>
   </footer>
</template>

<style scoped>
footer{
    width: 100%;
    height: 360px;
    background-color: rgb(0, 0, 0, .89);
}

footer .onsection{
    width: 83%;
    height: 229px;
    margin: 0 auto;
    display: flex;
    padding-top: 20px;
    background-color: transparent;
    
}

footer .onsection div{
    width: 33.3%;
    height: 100%;
    background-color: transparent;
    color: white;
}
   footer .onsection .logofooter{
    width: 40%;
    color: white;
   }
 footer .onsection  .logofooter .logo{
   width: 100%;
   height: 40%;
   display: flex;
   background-color: transparent;
   }
   footer .onsection  .logofooter p{
   margin-top: -4px;
   font-size: 13px;
   color: rgb(241, 237, 237);
   }
   footer .onsection .logofooter .logo{
    margin: 0;
    gap: 7px;
    cursor: pointer;
    }
   footer .onsection .logofooter .logo .pm, .provmark{
     
     align-self: center;
    }
   footer .onsection .logofooter .logo .pm{
    width: 50px;
    height: 50px;
    border-radius: 10px;
    background: linear-gradient(to bottom right, rgba(8, 0, 255, 0.93), rgb(53, 199, 53));
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: uppercase;
    font-size: 10px;
    color: white;
   }

   footer .onsection .logofooter .logo .provmark{
    line-height: 0px;
    width: 150px;
    height: 45px;
    padding-top: 0px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-color: transparent;
    color: white;
   }
    footer .onsection .logofooter .logo .provmark h2{
        margin-top: -50;
        text-transform: uppercase;
        font-size: 23px;
    }
    footer .onsection .logofooter .logo .provmark p{
    margin-top: 1px;
    text-transform:capitalize;
    font-size: 9px;
    letter-spacing: 2px;
    color: white
    }

    .onsection .linksrapido ul, .onsection .contacto ul{
      list-style: none;
      line-height: 30px;
      font-size: 15px;
      color: rgb(157, 151, 151);
    }
    .onsection .linksrapido ul li .links{
        text-decoration: none;
        color: rgb(157, 151, 151);
    }
     .onsection .linksrapido ul li .links:hover{
        color: white;
        transition: .4s;
     }
      .onsection .linksrapido ul li h2, .onsection .contacto ul li h2 {
        color: white;
      }
   footer .twosection{
    width: 83%;
    height: 110px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 1px rgb(138, 134, 134, .15) solid;
    background-color:transparent;
     color: rgb(157, 151, 151);
   }
</style>