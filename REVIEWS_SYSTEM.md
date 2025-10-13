# Sistema de Reseñas - Apple House v2

## 📋 Resumen del Sistema

Se ha implementado un sistema completo de reseñas y calificaciones con estrellas para los productos de Apple House v2.

## 🏗️ Arquitectura Implementada

### 1. **Modelo de Datos**

- **Producto (`Product.js`)**: Campo `user_ratings` con validaciones
- **Rating promedio**: Se calcula automáticamente
- **Validaciones**: Rating 1-5, reseña mín. 10 caracteres, máx. 500

### 2. **API Endpoints**

#### `/api/products/[id]/reviews`

- **GET**: Obtener todas las reseñas de un producto
- **POST**: Agregar nueva reseña (requiere autenticación)

#### `/api/products/[id]/reviews/[reviewId]`

- **PUT**: Actualizar reseña existente (solo el autor)
- **DELETE**: Eliminar reseña (solo el autor)

### 3. **Componentes UI**

#### `StarRating` - Componente base de estrellas

```jsx
<StarRating rating={4.5} maxStars={5} size="w-4 h-4" interactive={false} />
```

#### `InteractiveStarRating` - Estrellas clickeables

```jsx
<InteractiveStarRating value={rating} onChange={setRating} maxStars={5} />
```

#### `ProductRatingDisplay` - Display para productos

```jsx
<ProductRatingDisplay
  rating={4.2}
  reviewCount={25}
  showCount={true}
  size="w-4 h-4"
/>
```

#### `ProductReviews` - Componente principal

```jsx
<ProductReviews productId={product._id} />
```

### 4. **Hook Personalizado**

```jsx
const {
  reviews,
  averageRating,
  totalReviews,
  loading,
  submitting,
  submitReview,
  updateReview,
  deleteReview,
  refetchReviews,
} = useProductReviews(productId);
```

## 🚀 Funcionalidades

### ✅ **Implementadas**

- [x] Sistema de calificación con estrellas (1-5)
- [x] Reseñas con texto
- [x] Autenticación requerida para reseñas
- [x] Una reseña por usuario por producto
- [x] Reseñas solo con estrellas (texto opcional)
- [x] Edición y eliminación de reseñas propias
- [x] Cálculo automático de rating promedio
- [x] Display del rating en product cards
- [x] Display del rating en página de producto
- [x] Sección de reseñas en página de producto (independiente de tabs)
- [x] Validaciones de entrada
- [x] Manejo de errores
- [x] UI responsiva

### 🔄 **Características del Sistema**

- **Tiempo real**: Los ratings se actualizan inmediatamente
- **Seguridad**: Solo usuarios autenticados pueden reseñar
- **Validación**: Rating 1-5, reseña opcional (máx. 500 caracteres)
- **Una por usuario**: Previene spam de reseñas
- **Editable**: Los usuarios pueden editar/eliminar sus reseñas

## 🎯 **Uso en Componentes**

### En ProductCard

```jsx
<ProductCard
  {...product}
  rating={product.rating}
  user_ratings={product.user_ratings}
/>
```

### En ProductInfo

```jsx
<ProductRatingDisplay
  rating={product.rating}
  reviewCount={product.user_ratings?.length || 0}
/>
```

### En ProductTabs

```jsx
<ProductReviews productId={product._id} />
```

## 🛡️ **Validaciones y Seguridad**

### Backend

- Autenticación requerida para POST/PUT/DELETE
- Validación de ownership para edición/eliminación
- Validación de datos de entrada
- Prevención de reseñas duplicadas

### Frontend

- Validación en tiempo real
- Estados de carga
- Manejo de errores
- Confirmación para eliminación

## 📊 **Datos de Ejemplo**

### Estructura de una reseña:

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "rating": 5,
  "review": "Excelente producto, muy recomendado!",
  "date": "2025-01-13T..."
}
```

### Respuesta de API:

```json
{
  "reviews": [...],
  "averageRating": 4.3,
  "totalReviews": 15
}
```

## 🎨 **Estilos y UX**

- **Estrellas doradas** para ratings
- **Hover effects** en estrellas interactivas
- **Badges** con conteo de reseñas
- **Loading states** durante operaciones
- **Toast notifications** para feedback
- **Responsive design** en todos los componentes

## 🔧 **Configuración Adicional**

### NextAuth Update

Se actualizó `authOptions` para exportarlo y permitir `getServerSession`:

```javascript
export const authOptions = {
  // ... configuración
};
```

### Modelo Product Mejorado

Se agregaron validaciones al schema:

```javascript
rating: {
  type: Number,
  default: 0,
  min: 0,
  max: 5,
},
user_ratings: [{
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String,
    required: true,
    minlength: [10, 'Mínimo 10 caracteres'],
    maxlength: [500, 'Máximo 500 caracteres']
  }
}]
```

## 📝 **Próximos Pasos Sugeridos**

1. **Moderación**: Sistema de reportes/moderación
2. **Filtros**: Filtrar reseñas por rating
3. **Imágenes**: Permitir imágenes en reseñas
4. **Útil/No útil**: Sistema de votación en reseñas
5. **Estadísticas**: Dashboard con métricas de reseñas
6. **Notificaciones**: Email cuando se recibe una reseña

## 🚦 **Estado del Sistema**

**✅ LISTO PARA PRODUCCIÓN**

El sistema de reseñas está completamente funcional y listo para uso en producción.
