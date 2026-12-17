// De staat van een doos; de API stuurt de naam van de enum als string.
export type BoxCondition = "NEW" | "GOOD_AS_NEW" | "BAD";

// Dezelfde namen als bij "spel toevoegen" op /collection.
export const boxConditionLabels: Record<BoxCondition, string> = {
    NEW: "Nieuw",
    GOOD_AS_NEW: "Zo goed als nieuw",
    BAD: "In slechte staat",
};

// Een doos op de uitleenlijst. Een doos is een collection record; het id is ook
// het id voor een leenaanvraag (POST /api/boxes/{id}/requests).
export type Box = {
    id: number;
    game: {
        id: number;
        title: string;
        imageUrl: string;
    };
    // Bewust zonder e-mail: de uitleenlijst is zichtbaar voor elk lid.
    owner: {
        id: number;
        name: string;
    };
    condition: BoxCondition;
    note: string;
    // false = uitgeleend.
    isAvailable: boolean;
};
