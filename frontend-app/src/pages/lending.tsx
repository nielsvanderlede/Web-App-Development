import { Link } from "react-router-dom";
import "../../public/assets/css/lending.css";
import TitleHeader from "../components/TitleHeader";
import LendingCategory, { type Category } from "../components/features/lending/LendingCategory";
import { useState } from "react";
import type { LendingItemProps } from "../components/features/lending/LendingItem";
import LendingItem from "../components/features/lending/LendingItem";
import Button from "../components/Button";

function Lending() {
    const [activeCategory, setActiveCategory] = useState<Category>("Alle");

    const [lendingList, setLendingList] = useState<LendingItemProps[]>([
        {
            id: "1",
            name: "Catan",
            image: "/assets/images/games/catan.jpg",
            owner: "Lars Bakker",
            condition: "Goed",
            status: "available"
        },
        {
            id: "2",
            name: "Ticket to Ride: Europa",
            image: "/assets/images/games/ticket-to-ride.jpg",
            owner: "Emma de Vries",
            condition: "Uitstekend",
            status: "loaned"
        },
        {
            id: "3",
            name: "Pandemic",
            image: "/assets/images/games/pandemic.jpg",
            owner: "Noor Meijer",
            condition: "Goed",
            status: "available"
        },
        {
            id: "4",
            name: "7 Wonders",
            image: "/assets/images/games/7-wonders.jpg",
            owner: "Daan Smit",
            condition: "Uitstekend",
            status: "available"
        },
        {
            id: "5",
            name: "Root",
            image: "/assets/images/games/root.jpg",
            owner: "Emma de Vries",
            condition: "Zeer goed",
            status: "loaned"
        }
    ]);

    const filteredList = lendingList.filter((item) => {
        if (activeCategory === "Beschikbaar") return item.status === "available"
        if (activeCategory === "Uitgeleend") return item.status === "loaned"
        return true
    });

    return (
        <>
            <TitleHeader title="Uitleendienst" subtitle={`${filteredList.length} van ${lendingList.length} exemplaren beschikbaar`}>
                <Link to="/loans" className="button button-sm">Mijn aanvragen</Link>
            </TitleHeader>
            <LendingCategory activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
            <div className="lending-list">
                {filteredList.map((item) => (
                    <LendingItem key={item.id} {...item} />
                ))}
            </div>
        </>
    );
}

export default Lending;