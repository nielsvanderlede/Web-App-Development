import Tabs from "../../components/Tabs";

export type Category = "Alle" | "Uitgeleend" | "Beschikbaar";

interface LendingCategoryProps {
    activeCategory: Category;
    onSelectCategory: (category: Category) => void;
}

const categories: readonly Category[] = ["Alle", "Uitgeleend", "Beschikbaar"];

export default function LendingCategory({ activeCategory, onSelectCategory }: LendingCategoryProps) {
    return (
        <Tabs<Category>
            tabs={categories}
            activeTab={activeCategory}
            onChange={onSelectCategory}
        />
    );
}