import axios from 'axios';
import {FormData} from '../pages/form/form';

// interface FormData {
//   noms: string;
//   adresse_physique: string;
//   email: string;
//   numero_telephone: string;
  
//   nom_rattachement_institutionnel: string;
//   mission_institution: string[];
//   // notes_mission: string;
//   evaluation_mission: string;
//   rapport_mission: string;

//   nom_organisme: string;
//   mission_organisme: string[];
//   strategie_sectorielle_ministere: string;
//   annee_creation_organisme: string;

// budget_remuneration_annee1:string;
//       budget_remuneration_annee2:string;
//       budget_remuneration_annee3:string;

//       budget_fonctionnement_annee1:string;
//       budget_fonctionnement_annee2:string;
//       budget_fonctionnement_annee3:string;

//       budget_depense_annee1:string;
//       budget_depense_annee2:string;
//       budget_depense_annee3:string;

//       total_budget_previsionnel:string;

//       depense_remuneration_annee1:string;
//       depense_remuneration_annee2:string;
//       depense_remuneration_annee3:string;
      
//       depense_fonctionnement_annee1:string;
//       depense_fonctionnement_annee2:string;
//       depense_fonctionnement_annee3:string;

//       depense_capital_annee1:string;
//       depense_capital_annee2:string;
//       depense_capital_annee3:string;

//       total_depense_reelles:string;

//   taux_realisation_annuel:string;

//   objectif_organisme: string[];
//   objectif_organisme_atteint: string[];

//   taux_realisation_objectifs:string;

//   statut_juridique: string;
//   acte_creation: string;

//   // parafiscalite: string;
//   // montant_parafiscalite: string;

//   // recette: string;
//   // montant_recette: string;

//   // depense_exploitation_en_capital: string;
//   // montant_depense_exploitation_en_capital: string;
//   // masse_salariale: string;
//   // montant_financement: string;

//   // subvention_par_tresor_public: string;
//   // prise_en_charge_remuneration_par_tresor_public: string;

//   effectif_reel:string;
//   effectif_organique:string;
// }

interface ApiResponse {
  success: boolean;
  message: string;
}

const api = axios.create({
  baseURL: 'http://localhost:3001',
  // baseURL:'https://multivers-insights-api.onrender.com',
  timeout: 50000, // 10 seconds timeout
  headers: { 'Content-Type': 'application/json' }
});

export const sendForm = async (data: FormData): Promise<ApiResponse> => {
  try {
    const response = await api.post('/envoi', data);
    return { 
      success: true, 
      message: "Formulaire envoyé avec succès!" 
    };
  } catch (error) {
    console.error('API Error:', error);
    let message = "Erreur lors de l'envoi du formulaire";
    
    if (axios.isAxiosError(error) && error.response) {
      // Get server error message if available
      message = error.response.data?.error || message;
    }
    
    return { 
      success: false, 
      message 
    };
  }
};