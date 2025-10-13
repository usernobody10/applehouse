"use client"

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
    rating = 0,
    maxStars = 5,
    size = "w-4 h-4",
    interactive = false,
    onRatingChange,
    className = ""
}) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = maxStars - Math.ceil(rating);

    const handleStarClick = (starIndex) => {
        if (interactive && onRatingChange) {
            onRatingChange(starIndex + 1);
        }
    };

    return (
        <div className={cn("flex items-center gap-1", className)}>
            {/* Estrellas llenas */}
            {Array.from({ length: fullStars }, (_, index) => (
                <Star
                    key={`full-${index}`}
                    className={cn(
                        size,
                        "fill-yellow-400 text-yellow-400",
                        interactive && "cursor-pointer hover:scale-110 transition-transform"
                    )}
                    onClick={() => handleStarClick(index)}
                />
            ))}

            {/* Media estrella */}
            {hasHalfStar && (
                <div className="relative">
                    <Star
                        className={cn(size, "text-gray-300")}
                    />
                    <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: "50%" }}
                    >
                        <Star
                            className={cn(size, "fill-yellow-400 text-yellow-400")}
                        />
                    </div>
                </div>
            )}

            {/* Estrellas vacías */}
            {Array.from({ length: emptyStars }, (_, index) => (
                <Star
                    key={`empty-${index}`}
                    className={cn(
                        size,
                        "text-gray-300",
                        interactive && "cursor-pointer hover:scale-110 transition-transform hover:text-yellow-400"
                    )}
                    onClick={() => handleStarClick(fullStars + (hasHalfStar ? 1 : 0) + index)}
                />
            ))}
        </div>
    );
}

export function InteractiveStarRating({
    value = 0,
    onChange,
    maxStars = 5,
    size = "w-6 h-6"
}) {
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: maxStars }, (_, index) => {
                const starValue = index + 1;
                const isFilled = starValue <= value;

                return (
                    <Star
                        key={index}
                        className={cn(
                            size,
                            "cursor-pointer transition-all duration-200 hover:scale-110",
                            isFilled
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300 hover:text-yellow-400"
                        )}
                        onClick={() => onChange(starValue)}
                    />
                );
            })}
        </div>
    );
}