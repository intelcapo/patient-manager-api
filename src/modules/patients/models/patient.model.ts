export interface Person {
  id?: string;
  profilePictureURL?: string;
  documentType?: string;
  documentNumber?: string;
  name: string;
  lastName: string;
  gender?: string;
  birthDate: Date;
  phone?: string;
  email?: string;
  country?: string;
  city?: string;
  address?: string;
}

export interface Contact extends Omit<
  Person,
  | 'profilePictureURL'
  | 'documentType'
  | 'documentNumber'
  | 'gender'
  | 'birthDate'
  | 'country'
  | 'city'
  | 'address'
> {
  relationship: string;
}

export interface LegalDocument {
  id?: string;
  name?: string;
  url?: string;
  creationDate?: Date;
}

export interface Patient extends Person {
  genderIdentity?: string;
  currentAge?: number;
  maritalStatus?: string;
  educationLevel?: string;
  job?: string;
  socioEconomicStratum?: string;
  isVictimOfArmedConflict?: boolean;
  isDisplaced?: boolean;
  emergencyContacts?: EmergencyContact[];
  medicalInformation?: MedicalInformation;
  consultationReason?: string;
  documents?: PatientDocument[];
  habitsAndLifeStyleInformation?: {
    useAlcohol: boolean;
    useDrugs: boolean;
  };
  lastSessionDate: Date;
  status: boolean;
  sessions: any[];
  creationDate: Date;
  modificationDate: Date;
}

export interface EmergencyContact extends Contact {
  alias: string;
}

export interface MedicalInformation {
  hasEPSAffiliation?: boolean;
  EPSName?: string;
  hasPathologies?: boolean;
  pathologies?: string[];
  hasCurrentMedications?: boolean;
  currentMedicationNames: string[];
  hasAllergies?: boolean;
  allergyNames?: string[];
}

export interface PatientDocument extends LegalDocument {
  alias: string;
}
