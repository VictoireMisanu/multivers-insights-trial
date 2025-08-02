export interface ValidationError {
  noms?: string;
  adresse_physique?: string;
  email?: string;
  numero_telephone?: string;

  nom_rattachement_institutionnel?: string;
  mission_institution?: string;
  strategie_sectorielle_ministere?: string;
//   notes_mission?: string;
  evaluation_mission?: string;
  rapport_mission?: string;

  nom_organisme?: string;
  mission_organisme?: string;
  annee_creation_organisme?: string;

    budget_remuneration_annee1?:string;
    budget_remuneration_annee2?:string;
    budget_remuneration_annee3?:string;

    budget_fonctionnement_annee1?:string;
    budget_fonctionnement_annee2?:string;
    budget_fonctionnement_annee3?:string;

    budget_depense_annee1?:string;
    budget_depense_annee2?:string;
    budget_depense_annee3?:string;

    total_budget_previsionnel?:string;

      depense_remuneration_annee1?:string;
      depense_remuneration_annee2?:string;
      depense_remuneration_annee3?:string;
      
      depense_fonctionnement_annee1?:string;
      depense_fonctionnement_annee2?:string;
      depense_fonctionnement_annee3?:string;

      depense_capital_annee1?:string;
      depense_capital_annee2?:string;
      depense_capital_annee3?:string;

      total_depense_reelles?:string;

  taux_realisation_annuel?:string;

  objectif_organisme?:string;
  taux_realisation_objectifs?:string;
  
  statut_juridique?: string;
  
//   acte_creation_organisme?: string;
  
    parafiscalite?: string;
    montant_parafiscalite?: string;
    recette?: string;
    montant_recette?: string;

    depense_exploitation_en_capital?: string;
    montant_depense_exploitation_en_capital?: string;
    masse_salariale?: string;
    montant_financement?: string;

    subvention_par_tresor_public?: string;
    prise_en_charge_remuneration_par_tresor_public?: string;

    effectif_organique?:string;
    effectif_reel?:string;
}

export const validateForm = (data: Record<string, string>): ValidationError => {
  const errors: ValidationError = {};

  // Validate required fields
  if (!data.noms.trim()) {
    errors.noms = "Le nom est requis";
  }

  if (!data.email.trim()) {
    errors.email = "L'email est requis";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Format d'email invalide";
  }
  if (!data.adresse_physique.trim()) {
    errors.adresse_physique = "L'adresse physique est requise";
  }

  if (!data.numero_telephone.trim()) {
    errors.numero_telephone = "Le numéro de téléphone est requis";
  } else if (!/^\+?[0-9\s\-()]+$/.test(data.numero_telephone)) {
    errors.numero_telephone = "Format de téléphone invalide";
  }

  if (!data.nom_rattachement_institutionnel.trim()) {
    errors.nom_rattachement_institutionnel = "L'intitulé du ministère est requis";
  }

    if (!data.strategie_sectorielle_ministere.trim()) {
        errors.strategie_sectorielle_ministere = "La stratégie sectorielle est requise";
    }
    // if (!data.notes_mission.trim()) {
    //     errors.notes_mission = "La note de la mission est requise";
    // }
    // if (!data.evaluation_mission.trim()) {
    //     errors.evaluation_mission = "L'évaluation de la mission est requise";
    // }
    // if (!data.rapport_mission.trim()) {
    //     errors.rapport_mission = "Le rapport de la mission est requis";
    // }
    if (!data.nom_organisme.trim()) {
        errors.nom_organisme = "L'intitulé de l'organisme est requis";
    }
    
    if (!data.annee_creation_organisme || isNaN(Number(data.annee_creation_organisme))) {
        errors.annee_creation_organisme = "L'année de création est requise et doit être un nombre";
    } else if (Number(data.annee_creation_organisme) <= 0) {
        errors.annee_creation_organisme = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_remuneration_annee1 || isNaN(Number(data.budget_remuneration_annee1))) {
        errors.budget_remuneration_annee1 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_remuneration_annee1) <= 0) {
        errors.budget_remuneration_annee1 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_remuneration_annee2 || isNaN(Number(data.budget_remuneration_annee2))) {
        errors.budget_remuneration_annee2 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_remuneration_annee2) <= 0) {
        errors.budget_remuneration_annee2 = "Le montant doit être supérieur à zéro";
    }

    if (!data.budget_remuneration_annee3 || isNaN(Number(data.budget_remuneration_annee3))) {
        errors.budget_remuneration_annee3 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_remuneration_annee3) <= 0) {
        errors.budget_remuneration_annee3 = "Le montant doit être supérieur à zéro";
    }

    if (!data.budget_fonctionnement_annee1 || isNaN(Number(data.budget_fonctionnement_annee1))) {
        errors.budget_fonctionnement_annee1 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_fonctionnement_annee1) <= 0) {
        errors.budget_fonctionnement_annee1 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_fonctionnement_annee2 || isNaN(Number(data.budget_fonctionnement_annee2))) {
        errors.budget_fonctionnement_annee2 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_fonctionnement_annee2) <= 0) {
        errors.budget_fonctionnement_annee2 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_fonctionnement_annee3 || isNaN(Number(data.budget_fonctionnement_annee3))) {
        errors.budget_fonctionnement_annee3 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_fonctionnement_annee3) <= 0) {
        errors.budget_fonctionnement_annee3 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_depense_annee1 || isNaN(Number(data.budget_depense_annee1))) {
        errors.budget_depense_annee1 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_depense_annee1) <= 0) {
        errors.budget_depense_annee1 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_depense_annee2 || isNaN(Number(data.budget_depense_annee2))) {
        errors.budget_depense_annee2 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_depense_annee2) <= 0) {
        errors.budget_depense_annee2 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.budget_depense_annee3 || isNaN(Number(data.budget_depense_annee3))) {
        errors.budget_depense_annee3 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_depense_annee3) <= 0) {
        errors.budget_depense_annee3 = "Le montant de financement doit être supérieur à zéro";
    }

    if (!data.total_budget_previsionnel.trim()) {
        errors.total_budget_previsionnel = "Ce champ est requis";
    }

    if (!data.depense_remuneration_annee1 || isNaN(Number(data.depense_remuneration_annee1))) {
        errors.depense_remuneration_annee1 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_remuneration_annee1) <= 0) {
        errors.depense_remuneration_annee1 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_remuneration_annee2 || isNaN(Number(data.depense_remuneration_annee2))) {
        errors.depense_remuneration_annee2 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_remuneration_annee2) <= 0) {
        errors.depense_remuneration_annee2 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_remuneration_annee3 || isNaN(Number(data.depense_remuneration_annee3))) {
        errors.depense_remuneration_annee3 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_remuneration_annee3) <= 0) {
        errors.depense_remuneration_annee3 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_fonctionnement_annee1 || isNaN(Number(data.depense_fonctionnement_annee1))) {
        errors.depense_fonctionnement_annee1 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_fonctionnement_annee1) <= 0) {
        errors.depense_fonctionnement_annee1 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_fonctionnement_annee2 || isNaN(Number(data.depense_fonctionnement_annee2))) {
        errors.depense_fonctionnement_annee2 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.budget_fonctionnement_annee2) <= 0) {
        errors.depense_fonctionnement_annee2 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_fonctionnement_annee3 || isNaN(Number(data.depense_fonctionnement_annee3))) {
        errors.depense_fonctionnement_annee3 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_fonctionnement_annee3) <= 0) {
        errors.depense_fonctionnement_annee3 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_capital_annee1 || isNaN(Number(data.depense_capital_annee1))) {
        errors.depense_capital_annee1 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_capital_annee1) <= 0) {
        errors.depense_capital_annee1 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_capital_annee2 || isNaN(Number(data.depense_capital_annee2))) {
        errors.depense_capital_annee2 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_capital_annee2) <= 0) {
        errors.depense_capital_annee2 = "Le montant doit être supérieur à zéro";
    }

    if (!data.depense_capital_annee3 || isNaN(Number(data.depense_capital_annee3))) {
        errors.depense_capital_annee3 = "Ce champ est requis et doit être un nombre";
    } else if (Number(data.depense_capital_annee3) <= 0) {
        errors.depense_capital_annee3 = "Le montant être supérieur à zéro";
    }
    
    if (!data.total_depense_reelles.trim()) {
        errors.total_depense_reelles = "Ce champ est requis";
    }

    if (!data.taux_realisation_annuel.trim()) {
        errors.taux_realisation_annuel = "Le taux de réalisation est requis";
    }

    //     if (!data.mission_institution.trim()) {
    //     errors.mission_institution = "La mission est requise";
    // }

    // if (!data.mission_organisme.trim()) {
    //     errors.mission_organisme = "La mission de l'organisme est requise";
    // }

    const missionInstitutionStr = Array.isArray(data.mission_institution)
    ? data.mission_institution.join(',').trim()
    : (data.mission_institution ?? '').trim();

    if (!missionInstitutionStr) {
    errors.mission_institution = "Les missions de l'institution sont requises";
    }

    const missionOrganismeStr = Array.isArray(data.mission_organisme)
    ? data.mission_organisme.join(',').trim()
    : (data.mission_organisme ?? '').trim();

    if (!missionOrganismeStr) {
    errors.mission_organisme = "Les missions de l'organisme sont requises";
    }

    const objectifStr = Array.isArray(data.objectif_organisme)
    ? data.objectif_organisme.join(',').trim()
    : (data.objectif_organisme ?? '').trim();

    if (!objectifStr) {
    errors.objectif_organisme = "Les objectifs de l'organisme sont requis";
    }

    if (!data.taux_realisation_objectifs.trim()) {
        errors.taux_realisation_objectifs = "Le taux de réalisation est requis";
    }

    // if (!data.statut_juridique.trim()) {
    //     errors.statut_juridique = "Le statut juridique est requis";
    // }
    // if (!data.acte_creation_organisme.trim()) {
    //     errors.acte_creation_organisme = "Les documents légaux sont réquis";
    // }

    // if (!data.parafiscalite.trim() ) {
    // errors.parafiscalite = "L'information fiscale est requise";
    // }
//     if (!data.montant_parafiscalite.trim() || isNaN(Number(data.montant_parafiscalite))) {
//     errors.montant_parafiscalite = "Le montant est requis et doit être un nombre";
//     } else if (Number(data.montant_parafiscalite) <= 0) {
//     errors.montant_parafiscalite = "Le montant doit être supérieur à zéro";
//     }
//     if (!data.recette.trim()) {
//         errors.recette = "L'information de recette est requise";
//     }
//     if (!data.montant_recette.trim() || isNaN(Number(data.montant_recette))) {
//     errors.montant_recette = "Le montant de la recette est requis et doit être un nombre";
//   } else if (Number(data.montant_recette) <= 0) {
//     errors.montant_recette = "Le montant de la recette doit être supérieur à zéro";
//   }

    // if (!data.depense_exploitation_en_capital.trim()) {
    //         errors.depense_exploitation_en_capital = "L'information de dépense est requise";
    //     }
    // if (!data.montant_depense_exploitation_en_capital || isNaN(Number(data.montant_depense_exploitation_en_capital))) {
    //     errors.montant_depense_exploitation_en_capital = "Le montant de la dépense est requis et doit être un nombre";
    // } else if (Number(data.montant_depense_exploitation_en_capital) <= 0) {
    //     errors.montant_depense_exploitation_en_capital = "Le montant de la dépense doit être supérieur à zéro";
    // }
    // if (!data.masse_salariale.trim()) {
    //     errors.masse_salariale = "L'information de masse salariale est requise";
    // }
    // if (!data.montant_financement || isNaN(Number(data.montant_financement))) {
    //     errors.montant_financement = "Le montant de financement est requis et doit être un nombre";
    // } else if (Number(data.montant_financement) <= 0) {
    //     errors.montant_financement = "Le montant de financement doit être supérieur à zéro";
    // }
    
    // if (!data.subvention_par_tresor_public.trim()) {
    //     errors.subvention_par_tresor_public = "L'information de subvention est requise";
    // }
    // if (!data.prise_en_charge_remuneration_par_tresor_public || isNaN(Number(data.prise_en_charge_remuneration_par_tresor_public))) {
    //     errors.prise_en_charge_remuneration_par_tresor_public = "Le montant de prise en charge est requis et doit être un nombre";
    // } else if (Number(data.prise_en_charge_remuneration_par_tresor_public) <= 0) {
    //     errors.prise_en_charge_remuneration_par_tresor_public = "Le montant de prise en charge doit être supérieur à zéro";
    // }

    if (!data.effectif_organique || isNaN(Number(data.effectif_organique))) {
        errors.effectif_organique = "Le montant de prise en charge est requis et doit être un nombre";
    } else if (Number(data.effectif_organique) <= 0) {
        errors.effectif_organique = "Le montant de prise en charge doit être supérieur à zéro";
    }

    if (!data.effectif_reel || isNaN(Number(data.effectif_reel))) {
        errors.effectif_reel = "Le montant de prise en charge est requis et doit être un nombre";
    } else if (Number(data.effectif_reel) <= 0) {
        errors.effectif_reel = "Le montant de prise en charge doit être supérieur à zéro";
    }
  return errors;
};

export const isFormValid = (errors: ValidationError): boolean => {
  return Object.keys(errors).length === 0;
};