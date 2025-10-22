// ==========================================
// PRODUCTS DATABASE
// ==========================================

// Categories data
const categories = [
    { 
        id: 1, 
        name: 'Electrodomésticos', 
        description: 'Refrigeradoras, lavadoras, microondas y más', 
        icon_class: 'fas fa-tv',
        color: 'category-electrodomesticos',
        image: 'images/categories/electrodomesticos.jpg'
    },
    { 
        id: 2, 
        name: 'Ropa', 
        description: 'Jeans, camisas, vestidos y accesorios', 
        icon_class: 'fas fa-tshirt',
        color: 'category-ropa',
        image: 'images/categories/ropa.jpg'
    },
    { 
        id: 3, 
        name: 'Víveres', 
        description: 'Arroz, aceite, leche y productos básicos', 
        icon_class: 'fas fa-shopping-basket',
        color: 'category-viveres',
        image: 'images/categories/viveres.jpg'
    },
    { 
        id: 4, 
        name: 'Limpieza', 
        description: 'Detergentes, cloro y productos de aseo', 
        icon_class: 'fas fa-spray-can',
        color: 'category-limpieza',
        image: 'images/categories/limpieza.jpg'
    }
];

// Products database - 60 products total (15 per category)
const products = [
    // ==========================================
    // ELECTRODOMÉSTICOS (15 productos)
    // ==========================================
    {
        id: 1,
        name: 'Refrigeradora Samsung 18 ',
        price: 4500,
        stock: 5,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1606813902779-7bca08e79a4c'
        ],
        description: 'Refrigeradora de acero inoxidable con dispensador de agua y hielo, tecnología No Frost',
        is_featured: true,
        discount_percentage: 15,
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: 'Lavadora LG 19 kg',
        price: 3200,
        stock: 3,
        category_id: 1,
        images: [
            'images/products/electrodomesticos/lavadora-lg-1.jpg',
            'images/products/electrodomesticos/lavadora-lg-2.jpg',
            'images/products/electrodomesticos/lavadora-lg-1.jpg'
        ],
        description: 'Lavadora automática con tecnología inteligente AI DD y motor inverter',
        is_featured: false,
        discount_percentage: 10,
        rating: 4.7,
        reviews: 89
    },
    {
        id: 3,
        name: 'Microondas Panasonic 32L',
        price: 850,
        stock: 8,
        category_id: 1,
        images: [
            'images/products/electrodomesticos/microondas-panasonic-1.jpg',
            'images/products/electrodomesticos/microondas-panasonic-2.jpg',
            'images/products/electrodomesticos/microondas-panasonic-1.jpg'
        ],
        description: 'Microondas con grill y 10 niveles de potencia, plato giratorio',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.5,
        reviews: 67
    },
    {
        id: 4,
        name: 'Aire Acondicionado Split 12000 BTU',
        price: 2800,
        stock: 4,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1631889511689-299b47f11c45?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Aire acondicionado inverter con ahorro de energía y control remoto',
        is_featured: true,
        discount_percentage: 20,
        rating: 4.9,
        reviews: 156
    },
    {
        id: 5,
        name: 'Licuadora Oster 600W',
        price: 450,
        stock: 12,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Licuadora de alta potencia con jarra de vidrio y 6 velocidades',
        is_featured: false,
        discount_percentage: 5,
        rating: 4.6,
        reviews: 78
    },
    {
        id: 6,
        name: 'Televisor Smart 55" Samsung',
        price: 3800,
        stock: 6,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Smart TV 4K UHD con Tizen OS y control por voz',
        is_featured: true,
        discount_percentage: 12,
        rating: 4.8,
        reviews: 203
    },
    {
        id: 7,
        name: 'Plancha a Vapor Philips',
        price: 280,
        stock: 15,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Plancha de vapor con suela cerámica y sistema anti-calc',
        is_featured: false,
        discount_percentage: 8,
        rating: 4.4,
        reviews: 45
    },
    {
        id: 8,
        name: 'Horno Eléctrico 30L',
        price: 650,
        stock: 7,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Horno eléctrico con termostato y temporizador, bandejas incluidas',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.3,
        reviews: 34
    },
    {
        id: 9,
        name: 'Aspiradora Electrolux',
        price: 420,
        stock: 9,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Aspiradora potente con filtro HEPA y múltiples accesorios',
        is_featured: false,
        discount_percentage: 15,
        rating: 4.5,
        reviews: 56
    },
    {
        id: 10,
        name: 'Cafetera Nespresso',
        price: 890,
        stock: 4,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Cafetera automática con sistema de cápsulas y espumador de leche',
        is_featured: true,
        discount_percentage: 18,
        rating: 4.7,
        reviews: 92
    },
    {
        id: 11,
        name: 'Batidora KitchenAid',
        price: 1200,
        stock: 3,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Batidora de pie con 10 velocidades y bowl de acero inoxidable',
        is_featured: true,
        discount_percentage: 25,
        rating: 4.9,
        reviews: 134
    },
    {
        id: 12,
        name: 'Secadora de Ropa 8kg',
        price: 2100,
        stock: 2,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Secadora eléctrica con sensor de humedad y múltiples programas',
        is_featured: false,
        discount_percentage: 10,
        rating: 4.6,
        reviews: 67
    },
    {
        id: 13,
        name: 'Ventilador de Techo',
        price: 180,
        stock: 20,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Ventilador de techo con luz LED y control remoto',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.2,
        reviews: 28
    },
    {
        id: 14,
        name: 'Freidora de Aire 5L',
        price: 380,
        stock: 11,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Freidora sin aceite con tecnología de aire caliente',
        is_featured: false,
        discount_percentage: 20,
        rating: 4.5,
        reviews: 89
    },
    {
        id: 15,
        name: 'Extractor de Jugos',
        price: 320,
        stock: 8,
        category_id: 1,
        images: [
            'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Extractor de jugos centrífugo con múltiples velocidades',
        is_featured: false,
        discount_percentage: 12,
        rating: 4.3,
        reviews: 41
    },

    // ==========================================
    // ROPA (15 productos)
    // ==========================================
    {
        id: 16,
        name: 'Jean Levis 501 Original',
        price: 280,
        stock: 25,
        category_id: 2,
        images: [
            'images/products/ropa/jean-levis-1.jpg',
            'images/products/ropa/jean-levis-2.jpg',
            'images/products/ropa/jean-levis-1.jpg'
        ],
        description: 'Jean clásico de mezclilla premium, corte recto y talle regular',
        is_featured: true,
        discount_percentage: 25,
        rating: 4.8,
        reviews: 156
    },
    {
        id: 17,
        name: 'Camisa Polo Ralph Lauren',
        price: 450,
        stock: 18,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Camisa polo de algodón 100% con logo bordado y cuello ribeteado',
        is_featured: false,
        discount_percentage: 15,
        rating: 4.7,
        reviews: 89
    },
    {
        id: 18,
        name: 'Chaqueta Nike Deportiva',
        price: 680,
        stock: 12,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556821840-3a9c6e1c3507?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Chaqueta deportiva con tecnología Dri-FIT y capucha ajustable',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.6,
        reviews: 67
    },
    {
        id: 19,
        name: 'Vestido Zara Elegante',
        price: 320,
        stock: 22,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Vestido midi con detalles florales y corte A-line',
        is_featured: true,
        discount_percentage: 30,
        rating: 4.5,
        reviews: 78
    },
    {
        id: 20,
        name: 'Sudadera Adidas Original',
        price: 520,
        stock: 15,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1556821840-3a9c6e1c3507?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Sudadera con capucha y logo vintage, algodón 100%',
        is_featured: false,
        discount_percentage: 12,
        rating: 4.4,
        reviews: 45
    },
    {
        id: 21,
        name: 'Zapatillas Nike Air Max',
        price: 890,
        stock: 8,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Zapatillas deportivas con tecnología Air Max y suela de goma',
        is_featured: true,
        discount_percentage: 20,
        rating: 4.9,
        reviews: 203
    },
    {
        id: 22,
        name: 'Blusa de Seda Elegante',
        price: 180,
        stock: 30,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Blusa de seda natural con botones de nácar y corte clásico',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.3,
        reviews: 34
    },
    {
        id: 23,
        name: 'Pantalón Chino Dockers',
        price: 250,
        stock: 20,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1506629905607-1b0a0b0b0b0b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Pantalón chino de algodón con pliegues y corte clásico',
        is_featured: false,
        discount_percentage: 8,
        rating: 4.4,
        reviews: 56
    },
    {
        id: 24,
        name: 'Falda Lápiz Negra',
        price: 150,
        stock: 25,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Falda lápiz de poliéster con cierre lateral y forro',
        is_featured: false,
        discount_percentage: 15,
        rating: 4.2,
        reviews: 28
    },
    {
        id: 25,
        name: 'Cinturón de Cuero Genuino',
        price: 95,
        stock: 40,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Cinturón de cuero genuino con hebilla de metal y múltiples tallas',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.5,
        reviews: 67
    },
    {
        id: 26,
        name: 'Chaqueta de Cuero',
        price: 1200,
        stock: 5,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Chaqueta de cuero genuino con forro interior y cremallera',
        is_featured: true,
        discount_percentage: 35,
        rating: 4.8,
        reviews: 134
    },
    {
        id: 27,
        name: 'Bufanda de Lana',
        price: 65,
        stock: 35,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Bufanda de lana merino con estampado escocés y flecos',
        is_featured: false,
        discount_percentage: 10,
        rating: 4.3,
        reviews: 41
    },
    {
        id: 28,
        name: 'Gorra Baseball New Era',
        price: 120,
        stock: 50,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Gorra de béisbol ajustable con logo bordado y visera curva',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.4,
        reviews: 89
    },
    {
        id: 29,
        name: 'Reloj Casio Digital',
        price: 85,
        stock: 60,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Reloj digital resistente al agua con cronómetro y alarma',
        is_featured: false,
        discount_percentage: 12,
        rating: 4.6,
        reviews: 156
    },
    {
        id: 30,
        name: 'Bolso de Mano Coach',
        price: 450,
        stock: 8,
        category_id: 2,
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Bolso de mano de cuero con asas y compartimentos múltiples',
        is_featured: true,
        discount_percentage: 25,
        rating: 4.7,
        reviews: 92
    },

    // ==========================================
    // VÍVERES (15 productos)
    // ==========================================
    {
        id: 31,
        name: 'Arroz Premium 5kg',
        price: 45,
        stock: 100,
        category_id: 3,
        images: [
            'images/products/viveres/arroz-premium-1.jpg',
            'images/products/viveres/arroz-premium-1.jpg'
        ],
        description: 'Arroz de grano largo de alta calidad, perfecto para todos los platos',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.6,
        reviews: 78
    },
    {
        id: 32,
        name: 'Aceite Vegetal 1L',
        price: 28,
        stock: 150,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1593165788655-d1d7c14a5b4b?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1612801799890-7c5d1c45b44d?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Aceite vegetal 100% puro para cocinar, sin conservantes',
        is_featured: false,
        discount_percentage: 8,
        rating: 4.5,
        reviews: 67
    },
    {
        id: 33,
        name: 'Leche Entera 1L',
        price: 22,
        stock: 200,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Leche entera pasteurizada de vaca, rica en calcio y vitaminas',
        is_featured: true,
        discount_percentage: 5,
        rating: 4.7,
        reviews: 134
    },
    {
        id: 34,
        name: 'Café Molido Premium 500g',
        price: 65,
        stock: 70,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Café molido 100% arábica de origen, tostado medio',
        is_featured: false,
        discount_percentage: 18,
        rating: 4.8,
        reviews: 203
    },
    {
        id: 35,
        name: 'Huevos Frescos 30 unidades',
        price: 85,
        stock: 120,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Huevos frescos de granja libre, ricos en proteínas',
        is_featured: true,
        discount_percentage: 10,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 36,
        name: 'Azúcar Blanca 2kg',
        price: 18,
        stock: 180,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Azúcar blanca refinada, perfecta para repostería y bebidas',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.4,
        reviews: 45
    },
    {
        id: 37,
        name: 'Pasta Espagueti 1kg',
        price: 25,
        stock: 90,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Pasta de trigo duro, perfecta para salsas tradicionales',
        is_featured: false,
        discount_percentage: 12,
        rating: 4.3,
        reviews: 34
    },
    {
        id: 38,
        name: 'Cereales Integrales 750g',
        price: 35,
        stock: 60,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Cereales integrales con frutas deshidratadas y miel',
        is_featured: false,
        discount_percentage: 15,
        rating: 4.5,
        reviews: 56
    },
    {
        id: 39,
        name: 'Atún en Lata 180g',
        price: 12,
        stock: 200,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Atún en agua, rico en omega-3 y proteínas',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.2,
        reviews: 28
    },
    {
        id: 40,
        name: 'Pan Integral Artesanal',
        price: 8,
        stock: 50,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Pan integral hecho a mano, sin conservantes artificiales',
        is_featured: false,
        discount_percentage: 20,
        rating: 4.7,
        reviews: 67
    },
    {
        id: 41,
        name: 'Mantequilla 250g',
        price: 15,
        stock: 80,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Mantequilla natural sin sal, perfecta para cocinar y untar',
        is_featured: false,
        discount_percentage: 8,
        rating: 4.4,
        reviews: 41
    },
    {
        id: 42,
        name: 'Queso Gouda 200g',
        price: 28,
        stock: 40,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Queso gouda madurado, perfecto para tablas y sándwiches',
        is_featured: true,
        discount_percentage: 25,
        rating: 4.8,
        reviews: 134
    },
    {
        id: 43,
        name: 'Yogurt Griego 500g',
        price: 20,
        stock: 70,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Yogurt griego natural, rico en probióticos y proteínas',
        is_featured: false,
        discount_percentage: 10,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 44,
        name: 'Miel de Abeja 500g',
        price: 35,
        stock: 30,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Miel pura de abeja, endulzante natural y saludable',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.9,
        reviews: 156
    },
    {
        id: 45,
        name: 'Avena Orgánica 1kg',
        price: 30,
        stock: 55,
        category_id: 3,
        images: [
            'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Avena orgánica en hojuelas, rica en fibra y nutrientes',
        is_featured: false,
        discount_percentage: 18,
        rating: 4.7,
        reviews: 92
    },

    // ==========================================
    // LIMPIEZA (15 productos)
    // ==========================================
    {
        id: 46,
        name: 'Detergente Líquido 3L',
        price: 85,
        stock: 75,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Detergente líquido concentrado para ropa, elimina manchas difíciles',
        is_featured: false,
        discount_percentage: 15,
        rating: 4.5,
        reviews: 67
    },
    {
        id: 47,
        name: 'Desinfectante Multiusos',
        price: 35,
        stock: 90,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1563113530-57ba59cea4cc?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Limpiador multiusos con acción desinfectante, elimina bacterias',
        is_featured: false,
        discount_percentage: 20,
        rating: 4.4,
        reviews: 45
    },
    {
        id: 48,
        name: 'Papel Higiénico 12 rollos',
        price: 65,
        stock: 120,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Papel higiénico triple hoja, súper suave y absorbente',
        is_featured: true,
        discount_percentage: 12,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 49,
        name: 'Jabón de Baño Pack 3',
        price: 28,
        stock: 130,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Jabón de baño con aroma fresco, pack familiar de 3 unidades',
        is_featured: false,
        discount_percentage: 25,
        rating: 4.3,
        reviews: 34
    },
    {
        id: 50,
        name: 'Suavizante 3L',
        price: 95,
        stock: 65,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80',
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Suavizante de telas con aroma duradero, protege las fibras',
        is_featured: false,
        discount_percentage: 8,
        rating: 4.4,
        reviews: 56
    },
    {
        id: 51,
        name: 'Cloro Concentrado 1L',
        price: 18,
        stock: 100,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1563113530-57ba59cea4cc?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Cloro concentrado para desinfección y blanqueado',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.2,
        reviews: 28
    },
    {
        id: 52,
        name: 'Limpiavidrios 500ml',
        price: 22,
        stock: 80,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Limpiador para vidrios y espejos, sin rayas ni residuos',
        is_featured: false,
        discount_percentage: 15,
        rating: 4.5,
        reviews: 41
    },
    {
        id: 53,
        name: 'Escoba de Cerdas',
        price: 35,
        stock: 40,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Escoba de cerdas naturales, mango de madera ergonómico',
        is_featured: false,
        discount_percentage: 10,
        rating: 4.3,
        reviews: 67
    },
    {
        id: 54,
        name: 'Trapo de Microfibra 5 unidades',
        price: 25,
        stock: 60,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Trapo de microfibra super absorbente, pack de 5 unidades',
        is_featured: false,
        discount_percentage: 20,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 55,
        name: 'Ambientador Automático',
        price: 45,
        stock: 25,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1563113530-57ba59cea4cc?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Ambientador automático con sensor de movimiento',
        is_featured: true,
        discount_percentage: 30,
        rating: 4.7,
        reviews: 134
    },
    {
        id: 56,
        name: 'Detergente en Polvo 2kg',
        price: 55,
        stock: 70,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Detergente en polvo para ropa blanca y de color',
        is_featured: false,
        discount_percentage: 12,
        rating: 4.4,
        reviews: 56
    },
    {
        id: 57,
        name: 'Cepillo de Baño',
        price: 15,
        stock: 50,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Cepillo para baño con mango ergonómico y cerdas resistentes',
        is_featured: false,
        discount_percentage: 0,
        rating: 4.2,
        reviews: 34
    },
    {
        id: 58,
        name: 'Toallas de Papel 6 rollos',
        price: 32,
        stock: 85,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Toallas de papel absorbente, pack de 6 rollos',
        is_featured: false,
        discount_percentage: 18,
        rating: 4.5,
        reviews: 78
    },
    {
        id: 59,
        name: 'Desinfectante de Manos 500ml',
        price: 28,
        stock: 95,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1563113530-57ba59cea4cc?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Gel desinfectante para manos con alcohol al 70%',
        is_featured: false,
        discount_percentage: 25,
        rating: 4.8,
        reviews: 156
    },
    {
        id: 60,
        name: 'Kit de Limpieza Completo',
        price: 120,
        stock: 15,
        category_id: 4,
        images: [
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=400&fit=crop&q=80'
        ],
        description: 'Kit completo con todos los productos de limpieza esenciales',
        is_featured: true,
        discount_percentage: 35,
        rating: 4.9,
        reviews: 203
    }
];

// Special offers data
const specialOffers = [
    {
        id: 1,
        title: '¡50% OFF en Electrodomésticos!',
        description: 'Aprovecha esta super oferta del día con 50% de descuento en electrodomésticos seleccionados.',
        discount: '50%',
        image: 'images/offers/oferta-electrodomesticos.jpg',
        bgColor: 'from-red-500 to-pink-600',
        timeLeft: '2 días',
        products: ['Refrigeradora Samsung', 'Lavadora LG', 'Microondas Panasonic', 'Aire Acondicionado'],
        icon: 'fas fa-fire'
    },
    {
        id: 2,
        title: '30% en Toda la Ropa',
        description: 'Descuento especial del 30% en toda nuestra colección de ropa de temporada.',
        discount: '30%',
        image: 'images/offers/oferta-ropa.jpg',
        bgColor: 'from-blue-500 to-purple-600',
        timeLeft: '5 días',
        products: ['Jeans Levis', 'Camisas Polo', 'Chaquetas Nike', 'Zapatillas Air Max'],
        icon: 'fas fa-percent'
    },
    {
        id: 3,
        title: 'Pack Familiar de Víveres',
        description: 'Lleva el pack completo de víveres familiares con 25% de descuento.',
        discount: '25%',
        image: 'images/offers/oferta-viveres.jpg',
        bgColor: 'from-green-500 to-teal-600',
        timeLeft: '1 semana',
        products: ['Arroz Premium', 'Aceite Vegetal', 'Leche Entera', 'Huevos Frescos'],
        icon: 'fas fa-gift'
    },
    {
        id: 4,
        title: 'Kit de Limpieza Completo',
        description: 'Kit completo de productos de limpieza con envío gratis.',
        discount: '20%',
        image: 'images/offers/oferta-limpieza.jpg',
        bgColor: 'from-yellow-500 to-orange-600',
        timeLeft: '3 días',
        products: ['Detergente Líquido', 'Desinfectante', 'Papel Higiénico', 'Suavizante'],
        icon: 'fas fa-clock'
    }
];

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { categories, products, specialOffers };
}
