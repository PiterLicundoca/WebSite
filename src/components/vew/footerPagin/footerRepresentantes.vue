<template>
    <div class="footerService">
      <h1>Quer ser Representante PROVMARK?</h1>
      <p>Junte-se à nossa rede nacional e faça parte da revolução do marketing digital em Angola</p>
      <RouterLink to="/contacto" class="btnFalarConosco">
        Candidatrar-me Agora</RouterLink
      >
    </div>
</template>
<style scoped>
.footerService {
  width: 100%;
  height: 350px;
  margin: 0px 0;
  display: flex;
  color: white;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  line-height: 5px;
  background: linear-gradient(
    to right,
    rgba(8, 0, 255, 0.93),
    rgb(244, 115, 2)
  );
}

.btnFalarConosco {
  padding: 20px 25px;
  background-color: white;
  border-radius: 10px;
  margin-top: 30px;
  color: rgba(8, 0, 255, 0.93);
  font-size: 14px;
  text-decoration: none;
}
.btnFalarConosco:hover{
background-color: rgb(240, 235, 235);
transition: .8s;  
}
</style>