// The chart in a Vue application: a ref holds the chart, the component draws each new one.
import { TachyonChart } from '@tachyon-charts/vue';
import { computed, createApp, defineComponent, h, ref } from 'vue';
import { waveChart } from './chart';

const App = defineComponent({
  setup() {
    const frequency = ref(1);
    const status = ref('loading');
    const chart = computed(() => waveChart(frequency.value));
    return () => [
      h('button', { id: 'next', onClick: () => frequency.value++ }, 'New data'),
      h('span', { id: 'status' }, status.value),
      h(TachyonChart, {
        chart: chart.value,
        theme: 'auto',
        style: { display: 'block', height: '420px' },
        onReady: () => (status.value = 'ready'),
        onError: (message: string) => (status.value = message),
      }),
    ];
  },
});

createApp(App).mount('#app');
