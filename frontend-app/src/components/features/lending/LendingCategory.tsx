export type Category = "Alle" | "Uitgeleend" | "Beschikbaar";

interface LendingCategoryProps {
    activeCategory: Category;
    onSelectCategory: (category: Category) => void;
}

const categories: Category[] = ["Alle", "Uitgeleend", "Beschikbaar"];


export default function LendingCategory({ activeCategory, onSelectCategory }: LendingCategoryProps) {
    return (
        <div className="category-bar">
            {categories.map((category) => (
                <span
                    key={category}
                    className={`category-card-item ${activeCategory === category ? "active" : ""}`}
                    onClick={() => onSelectCategory(category)}
                >
                    {category}
                </span>
            ))}
        </div>
    );
}