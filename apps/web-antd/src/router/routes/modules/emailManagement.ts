import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'ic:baseline-view-in-ar',
      keepAlive: true,
      order: 1,
      title: $t('emailManagement.title'),
    },
    name: 'EmailManagement',
    path: '/emailManagement',
    children: [
      {
        meta: {
          title: $t('emailManagement.emailRecord'),
          icon: 'ic:baseline-10k',
        },
        name: 'EmailRecord',
        path: '/emailRecord',
        component: () => import('#/views/emailManagement/emailRecord/index.vue'),
      },
      {
        meta: {
          title: $t('emailManagement.emailModule'),
          icon: 'ic:baseline-10k',
        },
        name: 'EmailModule',
        path: '/emailModule',
        component: () => import('#/views/emailManagement/emailModule/index.vue'),
      },
    ],
  },
];

export default routes;
