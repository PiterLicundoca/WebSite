<script setup>

</script>
<template>
    <nav>
        <ul>
            <li><RouterLink class="links">Todos</RouterLink></li>
            <li><RouterLink class="links">Trafego Pago</RouterLink></li>
            <li><RouterLink class="links">Social Mídia</RouterLink></li>
            <li><RouterLink class="links">Design Gráfico</RouterLink></li>
            <li><RouterLink class="links">Criação de Sites</RouterLink></li>
            <li><RouterLink class="links">Produção de Vídeo</RouterLink></li>
        </ul>
    </nav>
</template>
<style scoped>
nav{
    width: 100%;
    height: 200px;
    margin: 5% 0 0 0;
    background-color: transparent;
    color: rgb(76, 79, 79);
    display: flex;
    justify-items: center;
}

nav ul{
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

nav ul li{
    text-decoration: none;
    cursor: pointer;
    list-style: none;
}
nav ul li .links{
text-decoration: none;
background-color: transparent;
padding:11px 12px;
border-radius: 10px;
}
</style>