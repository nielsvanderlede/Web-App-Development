export type User = {
    id: number;
    name: string;
    email: string;
    // "member" of "manager". Alleen om knoppen te tonen/verbergen:
    // de echte controle doet de server met de rol uit het (ondertekende) token.
    role: string;
    // Commissieleden zijn gewone leden met extra rechten; staat los van role.
    isCommittee: boolean;
};
