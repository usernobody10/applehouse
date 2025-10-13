import { dbConnect } from "@/db/db_config";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// PUT - Actualizar una reseña existente
export async function PUT(req, { params }) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { id, reviewId } = await params;
    const { rating, review } = await req.json();

    // Validaciones
    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        {
          error: "El rating debe ser un número entre 1 y 5",
        },
        { status: 400 }
      );
    }

    // Validar longitud máxima solo si hay texto
    if (review && review.trim().length > 500) {
      return NextResponse.json(
        {
          error: "La reseña no puede exceder 500 caracteres",
        },
        { status: 400 }
      );
    }

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    // Encontrar la reseña específica
    const reviewIndex = product.user_ratings.findIndex(
      (r) =>
        r._id.toString() === reviewId && r.userId.toString() === session.user.id
    );

    if (reviewIndex === -1) {
      return NextResponse.json(
        {
          error: "Reseña no encontrada o no tienes permisos para editarla",
        },
        { status: 404 }
      );
    }

    // Actualizar la reseña
    product.user_ratings[reviewIndex].rating = Number(rating);
    product.user_ratings[reviewIndex].date = new Date(); // Actualizar fecha de modificación

    // Solo actualizar review si tiene contenido
    const reviewText = (review || "").trim();
    if (reviewText.length > 0) {
      product.user_ratings[reviewIndex].review = reviewText;
    } else {
      product.user_ratings[reviewIndex].review = "";
    }

    // Recalcular el rating promedio
    const totalRatings = product.user_ratings.length;
    const sumRatings = product.user_ratings.reduce(
      (sum, r) => sum + r.rating,
      0
    );
    product.rating = Math.round((sumRatings / totalRatings) * 10) / 10;

    await product.save();

    return NextResponse.json({
      message: "Reseña actualizada exitosamente",
      newAverageRating: product.rating,
    });
  } catch (error) {
    console.error("Error al actualizar reseña:", error);
    return NextResponse.json(
      {
        error: "Error al actualizar la reseña",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar una reseña
export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { id, reviewId } = await params;

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    // Encontrar y eliminar la reseña
    const reviewIndex = product.user_ratings.findIndex(
      (r) =>
        r._id.toString() === reviewId && r.userId.toString() === session.user.id
    );

    if (reviewIndex === -1) {
      return NextResponse.json(
        {
          error: "Reseña no encontrada o no tienes permisos para eliminarla",
        },
        { status: 404 }
      );
    }

    product.user_ratings.splice(reviewIndex, 1);

    // Recalcular el rating promedio
    if (product.user_ratings.length > 0) {
      const totalRatings = product.user_ratings.length;
      const sumRatings = product.user_ratings.reduce(
        (sum, r) => sum + r.rating,
        0
      );
      product.rating = Math.round((sumRatings / totalRatings) * 10) / 10;
    } else {
      product.rating = 0; // Sin reseñas
    }

    await product.save();

    return NextResponse.json({
      message: "Reseña eliminada exitosamente",
      newAverageRating: product.rating,
      totalReviews: product.user_ratings.length,
    });
  } catch (error) {
    console.error("Error al eliminar reseña:", error);
    return NextResponse.json(
      {
        error: "Error al eliminar la reseña",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
