"use client";

import { Button } from "@/shared/ui/button";
import type { CellValue } from "@/entities/game";

/** Props for the GameCell component. */
interface GameCellProps {
	value: CellValue;
	index: number;
	disabled: boolean;
	isWinning?: boolean;
	onClick: (index: number) => void;
}

/** Single cell button; ignores clicks when already filled. */
export function GameCell({
	value,
	index,
	disabled,
	isWinning = false,
	onClick,
}: GameCellProps) {
	const handleClick = () => {
		if (value !== null) return;
		onClick(index);
	};

	return (
		<Button
			variant={isWinning ? "default" : "outline"}
			className={`h-20 w-20 text-3xl font-bold ${
				isWinning
					? "bg-green-600 hover:bg-green-600 text-white border-green-600"
					: value === "X"
						? "text-blue-600"
						: value === "O"
							? "text-red-600"
							: ""
			}`}
			disabled={disabled}
			onClick={handleClick}
			aria-label={value ? `Cell ${index + 1}: ${value}` : `Cell ${index + 1}: empty`}
			data-winning={isWinning ? "true" : undefined}
		>
			{value}
		</Button>
	);
}
