"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { getProducts } from "@/services/api";
import { useSearchParams } from "next/navigation";

// Custom hook para debounce
function useDebounce(value, delay) {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);

	return debouncedValue;
}

export function DeviceAutocomplete({
	value,
	onChange,
	placeholder = "Buscar dispositivo...",
}) {
	// Manejar valor inicial tanto string como objeto
	const initialValue = typeof value === 'string' ? value : (value?.name || '');
	const [inputValue, setInputValue] = useState(initialValue);
	const [isOpen, setIsOpen] = useState(false);
	const [highlightedIndex, setHighlightedIndex] = useState(0);
	const [isSearching, setIsSearching] = useState(false);
	const inputRef = useRef(null);
	const dropdownRef = useRef(null);
	const [products, setProducts] = useState([]);

	// Debounce el input con 300ms de delay
	const debouncedInputValue = useDebounce(inputValue, 300);

	// Sincronizar inputValue cuando el valor externo cambie
	useEffect(() => {
		const newValue = typeof value === 'string' ? value : (value?.name || '');
		if (newValue !== inputValue) {
			setInputValue(newValue);
		}
	}, [value]);

	const fetchProducts = useCallback((query) => {
		if (!query.trim()) {
			setProducts([]);
			setIsSearching(false);
			return;
		}

		setIsSearching(true);
		getProducts(`search=${encodeURIComponent(query)}`)
			.then((data) => {
				console.log("products", data.products);
				setProducts(data.products || []);
			})
			.catch((error) => {
				console.error("Failed to fetch products", error);
				setProducts([]);
			})
			.finally(() => {
				setIsSearching(false);
			});
	}, []);

	// Solo usar productos de la base de datos
	const filteredDevices = products.map(product => ({
		id: product._id || product.id,
		name: product.name || product.title,
		...product
	}));

	const handleInputChange = (e) => {
		const newValue = e.target.value;
		setInputValue(newValue);
		setIsOpen(true);
		setHighlightedIndex(0);
	};

	const handleSelectDevice = (device) => {
		const deviceName = typeof device === 'string' ? device : device.name;
		setInputValue(deviceName);
		onChange(device); // Pasamos el objeto completo al componente padre
		setIsOpen(false);
	};

	const handleKeyDown = (e) => {
		if (!isOpen || filteredDevices.length === 0) return;

		switch (e.key) {
			case "ArrowDown":
				e.preventDefault();
				setHighlightedIndex((prev) =>
					prev < filteredDevices.length - 1 ? prev + 1 : prev
				);
				break;
			case "ArrowUp":
				e.preventDefault();
				setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : prev));
				break;
			case "Enter":
				e.preventDefault();
				if (filteredDevices[highlightedIndex]) {
					handleSelectDevice(filteredDevices[highlightedIndex]);
				}
				break;
			case "Escape":
				setIsOpen(false);
				break;
		}
	};

	// Efecto para ejecutar la búsqueda con debounce
	useEffect(() => {
		if (debouncedInputValue && isOpen) {
			fetchProducts(debouncedInputValue);
		} else if (!debouncedInputValue) {
			setProducts([]);
			setIsSearching(false);
		}
	}, [debouncedInputValue, isOpen, fetchProducts]);

	// Efecto para manejar clicks fuera del componente
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target) &&
				inputRef.current &&
				!inputRef.current.contains(event.target)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	useEffect(() => {
		if (isOpen && dropdownRef.current) {
			const highlightedElement = dropdownRef.current.children[highlightedIndex];
			if (highlightedElement) {
				highlightedElement.scrollIntoView({
					block: "nearest",
					behavior: "smooth",
				});
			}
		}
	}, [highlightedIndex, isOpen]);

	return (
		<div className="relative w-full">
			<Input
				ref={inputRef}
				type="text"
				value={inputValue}
				onChange={handleInputChange}
				onKeyDown={handleKeyDown}
				onFocus={() => inputValue && setIsOpen(true)}
				placeholder={placeholder}
				className="w-full"
				autoComplete="off"
			/>

			{isOpen && (filteredDevices.length > 0 || isSearching) && (
				<div
					ref={dropdownRef}
					className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-md border border-border bg-popover shadow-lg"
				>
					{isSearching && (
						<div className="flex items-center justify-center px-4 py-3">
							<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
							<span className="ml-2 text-sm text-muted-foreground">
								Buscando...
							</span>
						</div>
					)}
					
					{!isSearching && filteredDevices.map((device, index) => {
						const deviceName = device.name;
						const isSelected = (typeof value === 'string' ? value === deviceName : value?.name === deviceName) || 
							(typeof value === 'object' && value?.id === device.id);
						
						return (
							<button
								key={device.id}
								type="button"
								onClick={() => handleSelectDevice(device)}
								className={cn(
									"flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors",
									"hover:bg-accent hover:text-accent-foreground",
									"focus:bg-accent focus:text-accent-foreground focus:outline-none",
									index === highlightedIndex &&
										"bg-accent text-accent-foreground",
									isSelected && "font-semibold"
								)}
								onMouseEnter={() => setHighlightedIndex(index)}
							>
								<div className="flex flex-col">
									<span className="text-popover-foreground">{deviceName}</span>
									{device.category && (
										<span className="text-xs text-muted-foreground">
											{device.category}
										</span>
									)}
								</div>
								{isSelected && <Check className="h-4 w-4 text-primary" />}
							</button>
						);
					})}
				</div>
			)}

			{isOpen && inputValue && !isSearching && filteredDevices.length === 0 && (
				<div className="absolute z-50 mt-2 w-full rounded-md border border-border bg-popover p-4 shadow-lg">
					<p className="text-sm text-muted-foreground">
						No se encontraron dispositivos para "{inputValue}"
					</p>
				</div>
			)}

			{isOpen && !inputValue && !isSearching && (
				<div className="absolute z-50 mt-2 w-full rounded-md border border-border bg-popover p-4 shadow-lg">
					<p className="text-sm text-muted-foreground">
						Escribe para buscar dispositivos...
					</p>
				</div>
			)}
		</div>
	);
}
