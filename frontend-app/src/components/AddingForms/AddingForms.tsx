import styles from "../AddGameForm.module.css";

type AddingFormsProps = {
    heading: string;
    description?: string;
    children: React.ReactNode;
};

export function AddingForms({ heading, description, children }: AddingFormsProps) {
    return (
        <>
            <header className={styles.header}>
                <div>
                    <h1>{heading}</h1>
                    {description && <p>{description}</p>}
                </div>
                {children}
            </header>
        </>
    )
}