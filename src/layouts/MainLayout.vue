<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-grey-9 text-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Izbornik"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>FieldLog</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item
          v-for="item in menu"
          :key="item.to"
          clickable
          :to="item.to"
          exact
        >
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const leftDrawerOpen = ref(false)

const menu = [
  { label: 'Početna', to: '/' },
  { label: 'Prijava', to: '/login' },
  { label: 'Registracija', to: '/register' },
  { label: 'Novo opažanje', to: '/observations' },
  { label: 'Moja opažanja', to: '/newobservation' },
  { label: 'Detalji opažanja', to: '/observationdetails/1' },
  { label: 'Senzori', to: '/senzori' },
  { label: 'Profil', to: '/profil' }
]

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>