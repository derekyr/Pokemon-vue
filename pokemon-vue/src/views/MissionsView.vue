<template>
  <div class="missions-container">
    <h1 class="title">Misiones Disponibles</h1>

    <ul class="mission-list">
      <li>🟡 Capturar 3 Pokémon</li>
      <li>🔵 Explorar la Zona 1</li>
      <li>🔴 Ganar una batalla rápida</li>
    </ul>

    <p class="desc">* Contenido en desarrollo para próximos Sprints *</p>
  </div>
  <button class="back-btn" @click="$router.push('/')">
      ⬅ Volver
    </button>
</template>

<script setup>
</script>

<style scoped>
.missions-container {
  text-align: center;
  padding: 40px;
  color: white;
}

.title {
  font-size: 32px;
  text-shadow: 0 0 10px #29b6f6;
  margin-bottom: 20px;
}

.mission-list {
  list-style: none;
  padding: 0;
  margin: 0 auto 20px auto;
  width: 280px;
  text-align: left;
}

.mission-list li {
  background: rgba(0, 255, 255, 0.15);
  border: 2px solid #29b6f6;
  padding: 12px;
  margin-bottom: 12px;
  border-radius: 10px;
  backdrop-filter: blur(4px);
}

.desc {
  opacity: 0.7;
  font-style: italic;
  margin-top: 15px;
}
</style>
