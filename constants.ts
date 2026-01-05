
import { Category, Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Camiseta Básica Preta',
    price: 49.90,
    sku: 'TSH-001',
    category: Category.CLOTHING,
    stock: 12,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbbAx0Sz75P0WAddLpSDlHQEkAYxflRLj0Qr0eRptI8LfA3l6q5Xyc92S_tqlK01PkFa3HvAvUdhz7bWpOLRgzN0-rN_ti8wpJU2pwQBlG6DlQpLFE6OnWrmoCtJVUyroIts3r9pzpdviXTaSpHyRFV9kKnYykRpxcBMxombsJgf_CgmXEPzAgKwqQAQr2IEQP3vo64UIGOIhYqc9svNV97aSBE6KpbAn6NnSfR89M6zhkLjT3S6_Q7_1Occei8ule0RaSB-dSkPo',
    description: 'Uma camiseta básica essencial feita de algodão 100% premium.'
  },
  {
    id: '2',
    name: 'Tênis Esportivo Runner',
    price: 199.90,
    sku: 'SNK-204',
    category: Category.FOOTWEAR,
    stock: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgIqVo-W8BPfkylXWCkYM7o8V4-2e2ID3PfPvBtfF5--OBdlW0H-iC-EjKFmUhbddDCeptuSuz1k-bjlAf_L7c8CrXbwwctyjEsXR8THp2yd1FlX6_BcGPSR0uTTuoCirnWO_0zgI_lYyGYqH0fcS7tPpSn7kvsbgPP5rW_GbRf1lrWEGuZ-RLH0Ux3-NR8rf6mzwiAOXFL9zy_PXSMSI9CwoNhFJyvw5fqsbE0oFbfCWeTVyhK36rXBGs14lp3qmorPMpb7i_1hk',
    description: 'Leveza e conforto para suas corridas diárias.'
  },
  {
    id: '3',
    name: 'Garrafa Térmica 500ml',
    price: 89.00,
    sku: 'BTL-009',
    category: Category.ACCESSORIES,
    stock: 20,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnT10CoRV-asuJxc19xccnsA-wSUH8xZuiR-XTIaR5Vz6QLPpfCEmFsxHQheBA8wJGz9V1a9bI2DcQv-6D0wF5xxHw0d_cNObmp5OWOx77R8zhTTozOPfzMTlUqdlwhKVcoXuyzH1ntFvU0bdAunr-NE64EtTQQzc3Cv44S58GcLvrT7JOPzTmEbhkImoOYeHKC8eHwXYhYsX1m6YXHMa4N1lRm7bxJgKL5pgFS6-4LjhX-C10P_qF27e3XKw1Lq-JNRLlKRz4rSM',
    description: 'Mantém sua bebida gelada por até 24 horas.'
  },
  {
    id: '4',
    name: 'Relógio Smartwatch',
    price: 450.00,
    sku: 'WCH-882',
    category: Category.ACCESSORIES,
    stock: 0,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSz98fTjHnDmdvIKeIgisja7ia-aah9My01s0ukfeacd8hO2e9t1gDn_26m7s6kshBXb3HsbnI0vlzWjnUrNN5NzZN8kAWefRLwuEe9r1RU2CIOPQFIwZRUEGmzptmGvWaZVCxGPVdAGqUaAXkkIuBOkwT05E5_9sb2hOWJVxLgiOBj0iEOXmgz7TkOGzxFx2qPPbquvxqLRjFEIWTXFlcEYpvaYdJwu8QCfKliH-V_3-S91c5PySXPu1j8imuCaI54TkaQ3XZXmU',
    description: 'O parceiro ideal para monitorar sua saúde.'
  }
];
