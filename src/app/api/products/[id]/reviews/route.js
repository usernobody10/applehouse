import { dbConnect } from "@/db/db_config";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// GET - Obtener todas las reseñas de un producto
export async function GET(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;

    const product = await Product.findById(id)
      .populate("user_ratings.userId", "email name")
      .select("user_ratings rating");

    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    // Ordenar reseñas por fecha (más recientes primero)
    const sortedReviews = product.user_ratings.sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    return NextResponse.json({
      reviews: sortedReviews,
      averageRating: product.rating,
      totalReviews: product.user_ratings.length,
    });
  } catch (error) {
    console.error("Error al obtener reseñas:", error);
    return NextResponse.json(
      {
        error: "Error al obtener las reseñas",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

// POST - Agregar una nueva reseña
export async function POST(req, { params }) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { id } = await params;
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

    // Verificar si el usuario ya tiene una reseña para este producto
    const existingReview = product.user_ratings.find(
      (r) => r.userId.toString() === session.user.id
    );

    if (existingReview) {
      return NextResponse.json(
        {
          error: "Ya has dejado una reseña para este producto",
        },
        { status: 400 }
      );
    }

    // Agregar la nueva reseña
    const newReview = {
      userId: session.user.id,
      rating: Number(rating),
      date: new Date(),
    };

    // Solo agregar review si tiene contenido
    const reviewText = (review || "").trim();
    if (reviewText.length > 0) {
      newReview.review = reviewText;
    }

    product.user_ratings.push(newReview);

    // Recalcular el rating promedio
    const totalRatings = product.user_ratings.length;
    const sumRatings = product.user_ratings.reduce(
      (sum, r) => sum + r.rating,
      0
    );
    product.rating = Math.round((sumRatings / totalRatings) * 10) / 10; // Redondear a 1 decimal

    await product.save();

    // Poblar la información del usuario para la respuesta
    await product.populate("user_ratings.userId", "email name");
    const addedReview = product.user_ratings[product.user_ratings.length - 1];

    return NextResponse.json(
      {
        message: "Reseña agregada exitosamente",
        review: addedReview,
        newAverageRating: product.rating,
        totalReviews: product.user_ratings.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error al agregar reseña:", error);
    return NextResponse.json(
      {
        error: "Error al agregar la reseña",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
