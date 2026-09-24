function WishlistForm() {
    return (
        <form>
            <label>
                Spel
                <select>
                    <option>Kies een spel uit de catalogus</option>
                    <option>testspel</option>
                </select>
            </label>

            <label>
                Prioriteit
                <select>
                    <option>Hoge prioriteit</option>
                    <option>Middelbare prioriteit</option>
                    <option>Lage prioriteit</option>
                </select>
            </label>

            <label>
                Staat
                <select>
                    <option>Nieuw</option>
                    <option>Zo goed als nieuw</option>
                    <option>In slechte staat</option>
                    <option>Maakt niet uit</option>
                </select>
            </label>

            <label>
                Editie
                <select>
                    <option>Nederlands</option>
                    <option>Engels</option>
                    <option>Maakt niet uit</option>
                </select>
            </label>

            <button type="button" className="primary-button">
                Toevoegen
            </button>
        </form>
    );
}

export default WishlistForm;
