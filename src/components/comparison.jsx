"use client";
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	Check,
	X,
	Smartphone,
	Cpu,
	HardDrive,
	Battery,
	Camera,
	Monitor,
	ArrowRightLeft,
} from "lucide-react";
import { DeviceAutocomplete } from "./device-autocomplete";

export function Comparison({ product }) {
	const [devices, setDevices] = useState([]);
	const [selectedDevice, setSelectedDevice] = useState("");

	useEffect(() => {
		if (product) {
			setDevices([product]);
		}
	}, [product]);

	const handleAddDevice = (device) => {
		if (!device || typeof device === "string") return;

		// Verificar si el dispositivo ya está en la lista
		const isAlreadyAdded = devices.some(
			(d) => d._id === device._id || d.id === device.id
		);

		if (!isAlreadyAdded && devices.length < 3) {
			setDevices((prev) => [...prev, device]);
			setSelectedDevice(""); // Limpiar la selección
		}
	};

	const handleRemoveDevice = (deviceId) => {
		setDevices((prev) => prev.filter((d) => (d._id || d.id) !== deviceId));
	};

	return (
		<Drawer>
			<DrawerTrigger asChild>
				<Button>
					<ArrowRightLeft />
					Comparar
				</Button>
			</DrawerTrigger>
			<DrawerContent className="max-h-[95vh] h-[95vh] md:max-h-[90vh] md:h-[90vh]">
				<div className="mx-auto w-full max-w-7xl">
					<DrawerHeader>
						<DrawerTitle>Comparar Dispositivos</DrawerTitle>
						<DrawerDescription>
							Selecciona hasta 3 dispositivos para comparar sus características
						</DrawerDescription>
						<header className="border-b border-border bg-card">
							<div className="container mx-auto px-4 py-3">
								<div>
									<DeviceAutocomplete
										value={selectedDevice}
										onChange={handleAddDevice}
									/>
									<div className="mt-4 flex items-center justify-between">
										<p className="text-sm text-muted-foreground">
											Selecciona hasta 3 dispositivos para comparar
										</p>
										<Badge variant="secondary">
											{devices.length}/3 dispositivos
										</Badge>
									</div>

									{/* Lista de dispositivos seleccionados */}
									{devices.length > 0 && (
										<div className="mt-4">
											<p className="text-sm font-medium mb-2">
												Dispositivos seleccionados:
											</p>
											<div className="flex flex-wrap gap-2">
												{devices.map((device) => (
													<Badge
														key={device._id || device.id}
														variant="outline"
														className="flex items-center gap-1"
													>
														{device.name}
														<button
															onClick={() =>
																handleRemoveDevice(device._id || device.id)
															}
															className="ml-1 text-destructive hover:text-destructive/80"
															type="button"
														>
															<X className="w-3 h-3" />
														</button>
													</Badge>
												))}
											</div>
										</div>
									)}
								</div>
							</div>
						</header>
					</DrawerHeader>
				</div>
				{/* Comparison Grid */}
				<div className="flex-1 mb-4 overflow-y-auto">
					{/* Mobile: Vertical stack */}
					<div className="md:hidden px-4 space-y-6">
						{devices?.map((device, index) => (
							<Card
								key={index}
								className="overflow-hidden flex flex-col w-full"
							>
								{/* Device Header */}
								<div className="bg-primary text-primary-foreground p-4">
									<div className="flex items-start justify-between">
										<div>
											<p className="text-sm font-medium opacity-90">
												{device.brand || device.category || "Sin marca"}
											</p>
											<h2 className="text-2xl font-bold mt-1">
												{device.name || device.title}
											</h2>
										</div>
										<Badge
											variant="secondary"
											className="bg-accent text-accent-foreground"
										>
											${device.price || "N/A"}
										</Badge>
									</div>
								</div>

								{/* Device Image */}
								<div className="bg-secondary p-4 flex items-center justify-center min-h-[200px]">
									<img
										src={
											device.image || device.images?.[0] || "/placeholder.svg"
										}
										alt={device.name || device.title}
										className="w-full max-w-[180px] h-auto object-contain"
									/>
								</div>

								{/* Specifications */}
								<div className="p-4 space-y-3">
									<h3 className="text-base font-semibold text-foreground flex items-center gap-2">
										<Smartphone className="w-4 h-4 text-primary" />
										Especificaciones
									</h3>

									<div className="space-y-2">
										{device.specifications?.map((spec, idx) => (
											<SpecRow
												key={spec._id || idx}
												icon={spec.icon || HardDrive} // Icono por defecto si no se proporciona
												label={spec.key}
												value={spec.value || "No especificado"}
											/>
										))}
									</div>
								</div>

								{/* Features */}
								{(device.features?.length > 0 || device.description) && (
									<div className="px-4 pb-3 space-y-2">
										<h3 className="text-base font-semibold text-foreground">
											Características
										</h3>
										<div className="flex flex-wrap gap-2">
											{device.features?.map((feature, idx) => (
												<Badge key={idx} variant="outline" className="text-sm">
													{feature}
												</Badge>
											))}
											{!device.features?.length && device.description && (
												<p className="text-sm text-muted-foreground">
													{device.description}
												</p>
											)}
										</div>
									</div>
								)}

								{/* Pros & Cons */}
								{(device.pros?.length > 0 || device.cons?.length > 0) && (
									<div className="px-4 pb-3 grid grid-cols-2 gap-3">
										<div>
											<h4 className="text-sm font-semibold text-foreground mb-2">
												Ventajas
											</h4>
											<ul className="space-y-2">
												{device.pros?.length > 0 ? (
													device.pros.map((pro, idx) => (
														<li
															key={idx}
															className="flex items-start gap-2 text-sm text-muted-foreground"
														>
															<Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
															<span>{pro}</span>
														</li>
													))
												) : (
													<li className="text-sm text-muted-foreground">
														No especificadas
													</li>
												)}
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-foreground mb-2">
												Desventajas
											</h4>
											<ul className="space-y-2">
												{device.cons?.length > 0 ? (
													device.cons.map((con, idx) => (
														<li
															key={idx}
															className="flex items-start gap-2 text-sm text-muted-foreground"
														>
															<X className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
															<span>{con}</span>
														</li>
													))
												) : (
													<li className="text-sm text-muted-foreground">
														No especificadas
													</li>
												)}
											</ul>
										</div>
									</div>
								)}

								{/* CTA Button */}
								<div className="px-4 pb-4 mt-auto">
									<Button className="w-full" size="sm">
										Ver más detalles
									</Button>
								</div>
							</Card>
						))}
					</div>

					{/* Desktop: Grid */}
					<div className="hidden md:block mx-6">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-6">
							{devices?.map((device, index) => (
								<Card
									key={index}
									className="overflow-hidden flex flex-col h-full"
								>
									{/* Device Header */}
									<div className="bg-primary text-primary-foreground p-4">
										<div className="flex items-start justify-between">
											<div>
												<p className="text-sm font-medium opacity-90">
													{device.brand || device.category || "Sin marca"}
												</p>
												<h2 className="text-2xl font-bold mt-1">
													{device.name || device.title}
												</h2>
											</div>
											<Badge
												variant="secondary"
												className="bg-accent text-accent-foreground"
											>
												${device.price || "N/A"}
											</Badge>
										</div>
									</div>

									{/* Device Image */}
									<div className="bg-secondary p-4 flex items-center justify-center min-h-[200px]">
										<img
											src={
												device.image || device.images?.[0] || "/placeholder.svg"
											}
											alt={device.name || device.title}
											className="w-full max-w-[180px] h-auto object-contain"
										/>
									</div>

									{/* Specifications */}
									<div className="p-4 space-y-3">
										<h3 className="text-base font-semibold text-foreground flex items-center gap-2">
											<Smartphone className="w-4 h-4 text-primary" />
											Especificaciones
										</h3>

										<div className="space-y-2">
											{device.specifications?.map((spec, idx) => (
												<SpecRow
													key={spec._id || idx}
													icon={spec.icon || HardDrive} // Icono por defecto si no se proporciona
													label={spec.key}
													value={spec.value || "No especificado"}
												/>
											))}
										</div>
									</div>

									{/* Features */}
									{(device.features?.length > 0 || device.description) && (
										<div className="px-4 pb-3 space-y-2">
											<h3 className="text-base font-semibold text-foreground">
												Características
											</h3>
											<div className="flex flex-wrap gap-2">
												{device.features?.map((feature, idx) => (
													<Badge
														key={idx}
														variant="outline"
														className="text-sm"
													>
														{feature}
													</Badge>
												))}
												{!device.features?.length && device.description && (
													<p className="text-sm text-muted-foreground">
														{device.description}
													</p>
												)}
											</div>
										</div>
									)}

									{/* Pros & Cons */}
									{(device.pros?.length > 0 || device.cons?.length > 0) && (
										<div className="px-4 pb-3 grid grid-cols-2 gap-3">
											<div>
												<h4 className="text-sm font-semibold text-foreground mb-2">
													Ventajas
												</h4>
												<ul className="space-y-2">
													{device.pros?.length > 0 ? (
														device.pros.map((pro, idx) => (
															<li
																key={idx}
																className="flex items-start gap-2 text-sm text-muted-foreground"
															>
																<Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
																<span>{pro}</span>
															</li>
														))
													) : (
														<li className="text-sm text-muted-foreground">
															No especificadas
														</li>
													)}
												</ul>
											</div>
											<div>
												<h4 className="text-sm font-semibold text-foreground mb-2">
													Desventajas
												</h4>
												<ul className="space-y-2">
													{device.cons?.length > 0 ? (
														device.cons.map((con, idx) => (
															<li
																key={idx}
																className="flex items-start gap-2 text-sm text-muted-foreground"
															>
																<X className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
																<span>{con}</span>
															</li>
														))
													) : (
														<li className="text-sm text-muted-foreground">
															No especificadas
														</li>
													)}
												</ul>
											</div>
										</div>
									)}

									{/* CTA Button */}
									<div className="px-4 pb-4 mt-auto">
										<Button className="w-full" size="sm">
											Ver más detalles
										</Button>
									</div>
								</Card>
							))}
						</div>
					</div>
				</div>
			</DrawerContent>
		</Drawer>
	);
}

function SpecRow({ icon: Icon, label, value }) {
	return (
		<div className="flex items-start gap-3">
			<Icon className="w-4 h-4 text-primary shrink-0 mt-1" />
			<div className="flex-1 min-w-0">
				<p className="text-sm font-medium text-foreground">{label}</p>
				<p className="text-sm text-muted-foreground">{value}</p>
			</div>
		</div>
	);
}
