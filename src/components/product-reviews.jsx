"use client"

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating, InteractiveStarRating } from "./star-rating";
import { MessageCircle, Edit2, Trash2, User } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export function ProductReviews({ productId }) {
    const { data: session } = useSession();
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Estado para nueva reseña
    const [newRating, setNewRating] = useState(0);
    const [newReview, setNewReview] = useState("");
    const [showReviewForm, setShowReviewForm] = useState(false);

    // Estado para editar reseña
    const [editingReview, setEditingReview] = useState(null);
    const [editRating, setEditRating] = useState(0);
    const [editReviewText, setEditReviewText] = useState("");

    useEffect(() => {
        fetchReviews();
    }, [productId]);

    const fetchReviews = async () => {
        try {
            const response = await fetch(`/api/products/${productId}/reviews`);
            if (response.ok) {
                const data = await response.json();
                setReviews(data.reviews);
                setAverageRating(data.averageRating);
                setTotalReviews(data.totalReviews);
            }
        } catch (error) {
            console.error('Error fetching reviews:', error);
            toast.error('Error al cargar las reseñas');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();

        if (!session) {
            toast.error('Debes iniciar sesión para dejar una reseña');
            return;
        }

        if (newRating === 0) {
            toast.error('Por favor selecciona una calificación');
            return;
        }

        // Validar longitud máxima solo si hay texto
        if (newReview.trim().length > 500) {
            toast.error('La reseña no puede exceder 500 caracteres');
            return;
        }

        setSubmitting(true);
        try {
            const response = await fetch(`/api/products/${productId}/reviews`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    rating: newRating,
                    review: newReview || "",
                }),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success('Reseña agregada exitosamente');
                setNewRating(0);
                setNewReview("");
                setShowReviewForm(false);
                fetchReviews(); // Recargar reseñas
            } else {
                toast.error(data.error || 'Error al agregar la reseña');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al enviar la reseña');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEditReview = async (reviewId) => {
        if (editRating === 0) {
            toast.error('Por favor selecciona una calificación');
            return;
        }

        // Validar longitud máxima solo si hay texto
        if (editReviewText.trim().length > 500) {
            toast.error('La reseña no puede exceder 500 caracteres');
            return;
        }

        try {
            const response = await fetch(`/api/products/${productId}/reviews/${reviewId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    rating: editRating,
                    review: editReviewText.trim(),
                }),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success('Reseña actualizada exitosamente');
                setEditingReview(null);
                fetchReviews();
            } else {
                toast.error(data.error || 'Error al actualizar la reseña');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al actualizar la reseña');
        }
    };

    const handleDeleteReview = async (reviewId) => {
        if (!confirm('¿Estás seguro de que quieres eliminar esta reseña?')) {
            return;
        }

        try {
            const response = await fetch(`/api/products/${productId}/reviews/${reviewId}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (response.ok) {
                toast.success('Reseña eliminada exitosamente');
                fetchReviews();
            } else {
                toast.error(data.error || 'Error al eliminar la reseña');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al eliminar la reseña');
        }
    };

    const startEditing = (review) => {
        setEditingReview(review._id);
        setEditRating(review.rating);
        setEditReviewText(review.review);
    };

    const cancelEditing = () => {
        setEditingReview(null);
        setEditRating(0);
        setEditReviewText("");
    };

    const userHasReview = session && reviews.some(
        review => review.userId._id === session.user.id
    );

    if (loading) {
        return (
            <div className="space-y-4">
                <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Título Principal */}
            <div className="border-b pb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                    Reseñas de clientes
                </h2>
                <p className="text-gray-600 mt-1">
                    Opiniones reales de usuarios que compraron este producto
                </p>
            </div>

            {/* Resumen de calificaciones */}
            <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center gap-4 mb-4">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900">
                            {averageRating.toFixed(1)}
                        </div>
                        <StarRating rating={averageRating} size="w-5 h-5" />
                        <div className="text-sm text-gray-600 mt-1">
                            {totalReviews} {totalReviews === 1 ? 'reseña' : 'reseñas'}
                        </div>
                    </div>

                    {session && !userHasReview && (
                        <Button
                            onClick={() => setShowReviewForm(!showReviewForm)}
                            className="ml-auto"
                        >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Escribir reseña
                        </Button>
                    )}
                </div>

                {/* Formulario para nueva reseña */}
                {showReviewForm && session && !userHasReview && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Escribe tu reseña</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmitReview} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Calificación
                                    </label>
                                    <InteractiveStarRating
                                        value={newRating}
                                        onChange={setNewRating}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Tu reseña (opcional)
                                    </label>
                                    <Textarea
                                        value={newReview}
                                        onChange={(e) => setNewReview(e.target.value)}
                                        placeholder="Comparte tu experiencia con este producto... (opcional)"
                                        rows={4}
                                        className="resize-none"
                                    />
                                    <div className="text-xs text-gray-500 mt-1">
                                        {newReview.length}/500 caracteres (opcional)
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        type="submit"
                                        disabled={submitting || newRating === 0 || newReview.trim().length > 500}
                                    >
                                        {submitting ? 'Enviando...' : 'Enviar reseña'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            setShowReviewForm(false);
                                            setNewRating(0);
                                            setNewReview("");
                                        }}
                                    >
                                        Cancelar
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Lista de reseñas */}
            <div className="space-y-4">

                {reviews.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Aún no hay reseñas para este producto.</p>
                        <p className="text-sm">¡Sé el primero en compartir tu experiencia!</p>
                    </div>
                ) : (
                    reviews.map((review) => (
                        <Card key={review._id} className="relative">
                            <CardContent className="pt-6">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                            <User className="w-5 h-5 text-gray-500" />
                                        </div>
                                        <div>
                                            <div className="font-medium">
                                                {review.userId?.name || review.userId?.email?.split('@')[0] || 'Usuario'}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {new Date(review.date).toLocaleDateString('es-ES', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    {session && review.userId._id === session.user.id && (
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => startEditing(review)}
                                            >
                                                <Edit2 className="w-3 h-3" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleDeleteReview(review._id)}
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </Button>
                                        </div>
                                    )}
                                </div>

                                {editingReview === review._id ? (
                                    // Modo edición
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Calificación
                                            </label>
                                            <InteractiveStarRating
                                                value={editRating}
                                                onChange={setEditRating}
                                            />
                                        </div>

                                        <Textarea
                                            value={editReviewText}
                                            onChange={(e) => setEditReviewText(e.target.value)}
                                            rows={3}
                                            className="resize-none"
                                        />

                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                onClick={() => handleEditReview(review._id)}
                                                disabled={editRating === 0 || editReviewText.trim().length > 500}
                                            >
                                                Guardar
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={cancelEditing}
                                            >
                                                Cancelar
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    // Modo visualización
                                    <div className="space-y-3">
                                        <StarRating rating={review.rating} />
                                        {review.review && review.review.trim() ? (
                                            <p className="text-gray-700 leading-relaxed">
                                                {review.review}
                                            </p>
                                        ) : (
                                            <p className="text-gray-500 italic text-sm">
                                                El usuario calificó este producto con {review.rating} {review.rating === 1 ? 'estrella' : 'estrellas'}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}