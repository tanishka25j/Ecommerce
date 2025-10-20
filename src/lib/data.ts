import type { Product, Order } from './types';

export const products: Product[] = [
  {
    id: 'prod_001',
    slug: 'cloud-storage-brick',
    name: 'Cloud Storage Brick',
    description: 'A physical brick that represents your cloud storage. Heavy, reliable, and surprisingly good for holding doors open. Do not drop on foot. Not an actual hard drive.',
    price: 79.99,
    images: ['cloud-storage-brick-1', 'cloud-storage-brick-2'],
    category: 'Hardware',
    stock: 100,
  },
  {
    id: 'prod_002',
    slug: 'server-rack-lamp',
    name: 'Server Rack Lamp',
    description: 'Light up your workspace with this miniature server rack lamp. Blinking LEDs simulate network traffic, giving you the feeling of being in a data center without the constant noise.',
    price: 129.99,
    images: ['server-rack-lamp-1', 'server-rack-lamp-2'],
    category: 'Home Office',
    stock: 50,
  },
  {
    id: 'prod_003',
    slug: 'kubernetes-coasters',
    name: 'Kubernetes Coasters',
    description: 'Orchestrate your beverages with this set of 4 laser-etched wooden coasters. Perfect for preventing container rings on your desk. Finally, a K8s tool that just works.',
    price: 24.99,
    images: ['kubernetes-coasters-1'],
    category: 'Accessories',
    stock: 200,
  },
  {
    id: 'prod_004',
    slug: 'vpc-rug',
    name: 'VPC Rug',
    description: 'Define your personal space with this Virtual Private Cloud rug. Its intricate network diagram design is a great conversation starter and a comfortable place for your feet.',
    price: 89.99,
    images: ['vpc-rug-1'],
    category: 'Home Decor',
    stock: 30,
  },
  {
    id: 'prod_005',
    slug: 'api-gateway-perfume',
    name: 'API Gateway Perfume',
    description: 'A unisex fragrance that smells like new electronics and ozone. The scent of innovation. Notes of JSON, with a hint of XML for a classic touch. Rate-limit your social interactions.',
    price: 59.99,
    images: ['api-gateway-perfume-1'],
    category: 'Lifestyle',
    stock: 0,
  },
  {
    id: 'prod_006',
    slug: 'docker-whale-plushie',
    name: 'Docker Whale Plushie',
    description: 'A soft, huggable container for your emotions. This Moby Dock plushie is the perfect companion for late-night coding sessions and deployment anxieties. Does not actually run containers.',
    price: 34.99,
    images: ['docker-whale-plushie-1'],
    category: 'Toys',
    stock: 150,
  },
  {
    id: 'prod_007',
    slug: 'ci-cd-pipeline-mug',
    name: 'CI/CD Pipeline Mug',
    description: 'A mug that changes color with hot liquids, revealing a successful build pipeline. Starts with "Build", then "Test", and finally "Deploy". If it breaks, you get a 500 error.',
    price: 19.99,
    images: ['ci-cd-pipeline-mug-1'],
    category: 'Accessories',
    stock: 80,
  },
  {
    id: 'prod_008',
    slug: 'load-balancer-scale',
    name: 'Load Balancer Scale',
    description: 'A beautifully designed kitchen scale that helps you evenly distribute ingredients. Its sleek, minimalist design will balance the aesthetic of any modern kitchen.',
    price: 49.99,
    images: ['load-balancer-scale-1'],
    category: 'Home Goods',
    stock: 40,
  }
];

export const orders: Order[] = [
    {
        id: 'ORD-2024001',
        userId: 'user_123',
        items: [
            { ...products[2], quantity: 1 },
            { ...products[5], quantity: 2 },
        ],
        total: 24.99 + (34.99 * 2),
        shippingAddress: {
            name: 'Jane Doe',
            address: '123 Cloud Lane',
            city: 'Serverville',
            state: 'CA',
            zip: '90210'
        },
        orderDate: '2024-07-15T14:30:00Z',
        status: 'Delivered'
    },
    {
        id: 'ORD-2024002',
        userId: 'user_123',
        items: [
            { ...products[1], quantity: 1 },
        ],
        total: 129.99,
        shippingAddress: {
            name: 'Jane Doe',
            address: '123 Cloud Lane',
            city: 'Serverville',
            state: 'CA',
            zip: '90210'
        },
        orderDate: '2024-07-28T10:05:00Z',
        status: 'Shipped'
    }
]
