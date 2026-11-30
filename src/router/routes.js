const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('../pages/HomePage.vue') },
      { path: 'login', component: () => import('../pages/LoginPage.vue') },
      { path: 'register', component: () => import('@/pages/RegisterPage.vue') },
      { path: 'observations', component: () => import('../pages/ObservationsPage.vue') },
      { path: 'newobservation', component: () => import('../pages/NewObservationPage.vue') },
      { path: 'observationdetails/:id', component: () => import('../pages/ObservationDetailsPage.vue') },
      { path: 'senzori', component: () => import('../pages/SensorsPage.vue') },
      { path: 'profil', component: () => import('../pages/ProfilePage.vue') }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
