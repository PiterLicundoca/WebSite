<script setup></script>
<template>
  <div class="orcamento">
    <ul>
      <li class="li1">
        <RouterLink class="links" to="sobre">solicitar orçamento</RouterLink>
        <font-awesome-icon icon="arrow-right" />
      </li>
    </ul>
  </div>
</template>
<style scoped>
.orcamento {
  width: 100%;
  height: 100px;
  margin-top: 0px;
  background-color: transparent;
  position: absolute;
  bottom: 10px;
}
.orcamento ul {
  padding: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  list-style: none;
  color: white;
}
.orcamento ul .li1 {
  width: 90%;
  background-color: rgb(213, 155, 9);
  text-transform: capitalize;
  gap: 10px;
  color: white;
  height: 40px;
  display: flex;
  cursor: pointer;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
}

.orcamento ul .li1:hover {
  background-color: rgb(194, 144, 17);
  transition: 0.4s;
}
.orcamento ul .links {
  text-decoration: none;
  color: white;
  font-weight: 300;
}
</style>
