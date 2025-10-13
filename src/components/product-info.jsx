"use client";
import { useState } from "react";
import { Plus, Minus, BadgePercent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { categoryLabel } from "@/utils/consts";
import { useCart } from "@/contexts/cart-context";
import FavoriteButton from "./favoriteButton";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Comparison } from "./comparison";
import { ProductRatingDisplay } from "./product-rating-display";

export function ProductInfo({ product }) {
	const [quantity, setQuantity] = useState(1);
	const [selectedColor, setSelectedColor] = useState(product.colors[0]);
	const [selectedStorage, setSelectedStorage] = useState(product.storages[0]);
	const { addToCart } = useCart();
	const { data } = useSession();

	const handleAddToCart = () => {
		addToCart({
			_id: product._id,
			name: product.name,
			image: product.images[0],
			price: product.price,
			quantity,
			color: selectedColor,
			storage: selectedStorage,
		});
		toast.success("Producto añadido al carrito", { duration: 1300 });
	};

	const isNewUser = data?.user
		? new Date().getTime() - new Date(data.user.createdAt).getTime() <
		  1000 * 60 * 60 * 24 * 7
		: false;

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">{product.name}</h1>

				{/* Rating Display */}
				<div className="mt-3">
					<ProductRatingDisplay
						rating={product.rating || 0}
						reviewCount={product.user_ratings?.length || 0}
						size="w-5 h-5"
					/>
				</div>

				<div className="mt-4 text-xl text-gray-500">
					<p
						className={
							isNewUser
								? "text-primary font-semibold line-through"
								: "font-bold text-2xl"
						}
					>
						$ {product.price.toLocaleString()} COP
					</p>
					<div
						className={cn(
							"text-primary flex-col items-start md:flex-row md:items-center hidden gap-2 text-red-500 font-semibold",
							isNewUser && "flex"
						)}
					>
						<p>$ {Math.floor(product.price * 0.9).toLocaleString()} COP</p>
						<p className="flex justify-center gap-2 items-center">
							<BadgePercent /> Nuevo usuario
						</p>
					</div>
				</div>
			</div>
			<div className="space-y-4">
				<div>
					{product.storages.length > 1 && (
						<h3 className="text-sm font-medium">Almacenamiento</h3>
					)}
					<RadioGroup
						defaultValue={selectedStorage}
						onValueChange={setSelectedStorage}
						className="mt-2 flex gap-2"
					>
						{product.storages.map((size) => (
							<Label
								key={size}
								className={`cursor-pointer rounded-md border p-2 ${
									selectedStorage === size
										? "border-black bg-black text-white"
										: "border-gray-200"
								}`}
							>
								<RadioGroupItem value={size} className="sr-only" />
								{size}
							</Label>
						))}
					</RadioGroup>
				</div>

				<div>
					{product.colors.length > 1 && (
						<h3 className="text-sm font-medium">Color</h3>
					)}
					<RadioGroup
						defaultValue={selectedColor}
						onValueChange={setSelectedColor}
						className="mt-2 flex gap-2 flex-wrap"
					>
						{product.colors.map((color) => (
							<Label
								key={color}
								className={`cursor-pointer capitalize rounded-md border p-2 ${
									selectedColor === color
										? "border-black bg-black text-white"
										: "border-gray-200"
								}`}
							>
								<RadioGroupItem value={color} className="sr-only" />
								{color}
							</Label>
						))}
					</RadioGroup>
				</div>

				<div className="flex flex-col gap-4 md:flex-row md:items-center">
					<div className="flex gap-4 items-center">
						<h3 className="text-sm font-medium">Cantidad</h3>
						<div className="flex items-center gap-2">
							<Button
								variant="outline"
								size="icon"
								onClick={() => setQuantity(Math.max(1, quantity - 1))}
							>
								<Minus className="h-4 w-4" />
							</Button>
							<span className="w-12 text-center">{quantity}</span>
							<Button
								variant="outline"
								size="icon"
								onClick={() => setQuantity(quantity + 1)}
							>
								<Plus className="h-4 w-4" />
							</Button>
						</div>
					</div>

					<div className="w-full md:w-auto">
						<Comparison product={product} />
					</div>
				</div>

				<div className="flex gap-4">
					<Button className="flex-1" onClick={handleAddToCart}>
						Añadir al carrito
					</Button>
					<FavoriteButton productId={product._id} />
				</div>

				<div className="border-t pt-4">
					<div className="space-y-2 text-sm">
						<div className="flex">
							<span className="w-20 text-gray-500">Categoria:</span>
							<span>{categoryLabel[product.category]}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
