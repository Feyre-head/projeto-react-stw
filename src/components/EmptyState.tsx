import { Button } from "@/components/ui/button";


export default function EmptyState({ icon: Icon, title, subtitle, cta, onCta }: any) {
    return (
        <div className="text-center p-10 border border-dashed rounded-2xl">
            <div className="grid place-items-center gap-3">
                <Icon className="w-10 h-10" />
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto">{subtitle}</p>
                {cta && (
                    <Button onClick={onCta} className="mt-2">{cta}</Button>
                )}
            </div>
        </div>
    );
}