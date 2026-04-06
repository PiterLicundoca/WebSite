<script setup>
</script>
<template>
    <nav>
        <ul>
            <li><RouterLink to="#"  class="links">Todos</RouterLink></li>
            <li><RouterLink  class="links">Marketing Digital</RouterLink></li>
            <li><RouterLink  class="links">Projecto</RouterLink></li>
            <li><RouterLink class="links">Desenvolvimento</RouterLink></li>
            <li><RouterLink class="links">Consultoria</RouterLink></li>
            <li><RouterLink class="links">Formação</RouterLink></li>
            <li><RouterLink class="links">Produção</RouterLink></li>
        </ul>
    </nav>
</template>
<style scoped>
nav ul li .links.router-link-active{
    background-color:  rgb(57, 57, 194);
    color: white;
}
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