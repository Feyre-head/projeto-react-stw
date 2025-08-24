// src/components/CompatBadge.tsx
import { Badge } from "@/components/ui/badge"
import { Percent } from "lucide-react"

export default function CompatBadge({ value }: { value: number }) {
    const tone =
        value >= 85 ? "bg-green-100 text-green-800"
            : value >= 70 ? "bg-yellow-100 text-yellow-800"
                : "bg-red-100 text-red-800"

    return (
        <Badge className={`${tone} rounded-full gap-1`}>
            <Percent className="w-3 h-3" /> {value}%
        </Badge>
    )
}
