<template>
  <div class="container">
    <h1>Personen-Verwaltung</h1>
    <p class="engine-badge">Framework: <strong>Vue.js</strong></p>
    
    <div v-if="loading" class="loading">Lädt...</div>
    
    <template v-else>
      <div class="stats">
        <p>Gesamt: <strong>{{ persons.length }}</strong> Personen</p>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Telefon</th>
            <th>Stadt</th><th>Position</th><th>Firma</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="person in persons" :key="person.id">
            <td>{{ person.id }}</td>
            <td>{{ person.fullName }}</td>
            <td>{{ person.email }}</td>
            <td>{{ person.phone }}</td>
            <td>{{ person.city }}</td>
            <td>{{ person.jobTitle }}</td>
            <td>{{ person.company }}</td>
          </tr>
        </tbody>
      </table>
    </template>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'PersonList',
  data() {
    return {
      persons: [],
      loading: true
    }
  },
  mounted() {
    axios.get('/api/persons')
      .then(response => {
        this.persons = response.data
        this.loading = false
      })
      .catch(error => {
        console.error('Fehler:', error)
        this.loading = false
      })
  }
}
</script>

<style scoped>
/* Styles in style.css */
</style>
