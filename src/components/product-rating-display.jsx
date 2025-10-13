"use client"

import { StarRating } from "./star-rating";
import { Badge } from "@/components/ui/badge";

export function ProductRatingDisplay({
    rating = 0,
    reviewCount = 0,
    showCount = true,
    size = "w-4 h-4",
    className = ""
}) {
    if (reviewCount === 0) {
        return (
            <div className={`flex items-center gap-2 text-sm text-gray-500 ${className}`}>
                <StarRating rating={0} size={size} />
                <span>Sin reseñas</span>
            </div>
        );
    }

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <StarRating rating={rating} size={size} />
            <div className="flex items-center gap-1 text-sm">
                <span className="font-medium">{rating.toFixed(1)}</span>
                {showCount && (
                    <>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-500">
                            {reviewCount} {reviewCount === 1 ? 'reseña' : 'reseñas'}
                        </span>
                    </>
                )}
            </div>
        </div>
    );
}

export function ProductRatingBadge({ rating = 0, reviewCount = 0 }) {
    if (reviewCount === 0) return null;

    let variant = "secondary";
    if (rating >= 4.5) variant = "default";
    else if (rating >= 4.0) variant = "secondary";
    else if (rating >= 3.0) variant = "outline";

    return (
        <Badge variant={variant} className="gap-1">
            <StarRating rating={rating} size="w-3 h-3" />
            {rating.toFixed(1)}
        </Badge>
    );
}