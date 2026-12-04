// Wachtwoordeisen, gelijk aan PasswordRules in GameShelf.Api/Dtos/UserDtos.cs.
// Pas ze samen aan, anders keurt de server iets af dat het formulier goedvindt.

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 100;

export type PasswordRule = {
    label: string;
    test: (password: string) => boolean;
};

export const passwordRules: PasswordRule[] = [
    { label: `Minimaal ${PASSWORD_MIN_LENGTH} tekens`, test: (p) => p.length >= PASSWORD_MIN_LENGTH },
    { label: "Een kleine letter", test: (p) => /[a-z]/.test(p) },
    { label: "Een hoofdletter", test: (p) => /[A-Z]/.test(p) },
    { label: "Een cijfer", test: (p) => /\d/.test(p) },
    { label: "Een speciaal teken (bijv. ! @ # ?)", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export const PASSWORD_ERROR_MESSAGE =
    "Wachtwoord moet minimaal 8 tekens zijn en een kleine letter, een hoofdletter, een cijfer en een speciaal teken bevatten.";

export function isPasswordValid(password: string): boolean {
    return password.length <= PASSWORD_MAX_LENGTH && passwordRules.every((rule) => rule.test(password));
}
