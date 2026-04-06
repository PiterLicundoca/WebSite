<template>
    <div class="footerService">
      <h1>Não encontrou o que procura?</h1>
      <p>Entre em contato connosco para soluções personalizadas</p>
      <RouterLink to="/contacto" class="btnFalarConosco">
        Falar com Consultor</RouterLink
      >
    </div>
</template>
<style scoped>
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