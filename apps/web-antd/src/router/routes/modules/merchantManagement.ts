import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'ic:baseline-view-in-ar',
      keepAlive: true,
      order: 1000,
      title: $t('merchantManagement.title'),
    },
    name: 'MerchantManagement',
    path: '/merchantManagement',
    children: [
      {
        meta: {
          title: $t('merchantManagement.merchantList'),
          icon: 'ic:baseline-person',
        },
        name: 'MerchantList',
        path: '/merchantList',
        component: () =>
          import('#/views/merchantManagement/merchantList/index.vue'),
      },
      {
        meta: {
          title: $t('merchantManagement.proxyList'),
          icon: 'ic:baseline-10k',
        },
        name: 'ProxyList',
        path: '/proxyList',
        component: () =>
          import('#/views/merchantManagement/proxyList/index.vue'),
      },
    ],
  },
];

export default routes;
