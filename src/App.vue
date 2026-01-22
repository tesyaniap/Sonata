<template>
  <div id="app">
    <HomeUser />
  </div>
</template>

<script>
import HomeUser from './components/HomeUser.vue';

export default {
  name: 'App',
  components: {
    HomeUser
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
}
</style>
