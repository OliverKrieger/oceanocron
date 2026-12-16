export const characterTextFields = {
    full_name: 'Full name',
    race: 'Race',
    date_of_birth: 'Date of birth',
    height: 'Height',
    eye_colour: 'Eye colour',
    hair_colour: 'Hair colour',
    occupation: 'Occupation',
    first_appearance: 'First appearance',
    status: 'Status',
    affiliation: 'Affiliation',
}

export type CharacterTextField = keyof typeof characterTextFields
export const characterTextKeys = Object.keys(characterTextFields) as CharacterTextField[]

export type CharacterDetails = Record<CharacterTextField, string | null> & { languages: string[] }

export type Character = CharacterDetails & {
    id: string
    entry_id: string | null
}
