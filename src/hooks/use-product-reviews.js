"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";

export function useProductReviews(productId) {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/products/${productId}/reviews`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data.reviews);
        setAverageRating(data.averageRating);
        setTotalReviews(data.totalReviews);
      } else {
        throw new Error("Error al cargar las reseñas");
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
      toast.error("Error al cargar las reseñas");
    } finally {
      setLoading(false);
    }
  };

  const submitReview = async (rating, review) => {
    try {
      setSubmitting(true);
      const response = await fetch(`/api/products/${productId}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rating,
          review: review.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Reseña agregada exitosamente");
        await fetchReviews(); // Recargar reseñas
        return { success: true };
      } else {
        toast.error(data.error || "Error al agregar la reseña");
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al enviar la reseña");
      return { success: false, error: "Error de conexión" };
    } finally {
      setSubmitting(false);
    }
  };

  const updateReview = async (reviewId, rating, review) => {
    try {
      const response = await fetch(
        `/api/products/${productId}/reviews/${reviewId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rating,
            review: review.trim(),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Reseña actualizada exitosamente");
        await fetchReviews();
        return { success: true };
      } else {
        toast.error(data.error || "Error al actualizar la reseña");
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al actualizar la reseña");
      return { success: false, error: "Error de conexión" };
    }
  };

  const deleteReview = async (reviewId) => {
    if (!confirm("¿Estás seguro de que quieres eliminar esta reseña?")) {
      return { success: false };
    }

    try {
      const response = await fetch(
        `/api/products/${productId}/reviews/${reviewId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Reseña eliminada exitosamente");
        await fetchReviews();
        return { success: true };
      } else {
        toast.error(data.error || "Error al eliminar la reseña");
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al eliminar la reseña");
      return { success: false, error: "Error de conexión" };
    }
  };

  useEffect(() => {
    if (productId) {
      fetchReviews();
    }
  }, [productId]);

  return {
    reviews,
    averageRating,
    totalReviews,
    loading,
    submitting,
    submitReview,
    updateReview,
    deleteReview,
    refetchReviews: fetchReviews,
  };
}
