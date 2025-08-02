import React, { useEffect, useState } from 'react';
import { signOut } from "firebase/auth";
import { auth } from "../../components/firebase/firebase";
import { sendForm } from '../../services/api';
import FormInput from '../../components/form/formInput';
import LoadingButton from '../../components/form/loadingButton';
import Toast from '../../components/form/toast';
import { validateForm, isFormValid, ValidationError } from '../../components/utils/validation';
import { ministries } from '../../components/ministry/ministry';

export interface FormData {
  [key: string]: string | string[] | number;

  noms: string;
  adresse_physique: string;
  email: string;
  numero_telephone: string;

  nom_organisme: string;
  annee_creation_organisme: string;
  nom_rattachement_institutionnel: string;

  mission_institution: string[];
  strategie_sectorielle_ministere: string;
  mission_organisme: string[];
  objectif_organisme: string[];
  selectedObjectifs: string[];

  taux_realisation_objectifs: number;

  // Budget prévisionnel annuel
  budget_remuneration_annee1: number;
  budget_remuneration_annee2: number;
  budget_remuneration_annee3: number;

  budget_fonctionnement_annee1: number;
  budget_fonctionnement_annee2: number;
  budget_fonctionnement_annee3: number;

  budget_depense_annee1: number;
  budget_depense_annee2: number;
  budget_depense_annee3: number;

  total_budget_previsionnel: number;

  // Dépenses réelles annuelles
  depense_remuneration_annee1: number;
  depense_remuneration_annee2: number;
  depense_remuneration_annee3: number;

  depense_fonctionnement_annee1: number;
  depense_fonctionnement_annee2: number;
  depense_fonctionnement_annee3: number;

  depense_capital_annee1: number;
  depense_capital_annee2: number;
  depense_capital_annee3: number;

  total_depense_reelles: number;

  taux_realisation_annuel: number;

  effectif_reel: number;
  effectif_organique: number;
}


const Form: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
  noms: "",
  adresse_physique: "",
  email: "",
  numero_telephone: "",

  nom_rattachement_institutionnel: "",
  mission_institution: [],

  nom_organisme: "",
  strategie_sectorielle_ministere: "",
  mission_organisme: [],
  annee_creation_organisme: "",

  budget_remuneration_annee1: 0,
  budget_remuneration_annee2: 0,
  budget_remuneration_annee3: 0,

  budget_fonctionnement_annee1: 0,
  budget_fonctionnement_annee2: 0,
  budget_fonctionnement_annee3: 0,

  budget_depense_annee1: 0,
  budget_depense_annee2: 0,
  budget_depense_annee3: 0,

  total_budget_previsionnel: 0,

  depense_remuneration_annee1: 0,
  depense_remuneration_annee2: 0,
  depense_remuneration_annee3: 0,

  depense_fonctionnement_annee1: 0,
  depense_fonctionnement_annee2: 0,
  depense_fonctionnement_annee3: 0,

  depense_capital_annee1: 0,
  depense_capital_annee2: 0,
  depense_capital_annee3: 0,

  total_depense_reelles: 0,

  taux_realisation_annuel: 0,

  objectif_organisme: [],
  selectedObjectifs: [],

  taux_realisation_objectifs: 0,

  effectif_organique: 0,
  effectif_reel: 0,
});


  const [errors, setErrors] = useState<ValidationError>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: '',
    type: 'info' as 'success' | 'error' | 'info'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error for this field when user types
    if (errors[name as keyof ValidationError]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.href = "/";
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
      showToast("Erreur lors de la déconnexion", "error");
    }
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ show: true, message, type });
  };

  const closeToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

const resetForm = () => {
  setFormData({
    noms: "",
    adresse_physique: "",
    email: "",
    numero_telephone: "",

    nom_rattachement_institutionnel: "",
    mission_institution: [],

    nom_organisme: "",
    strategie_sectorielle_ministere: "",
    mission_organisme: [],
    annee_creation_organisme: "",

    budget_remuneration_annee1: 0,
    budget_remuneration_annee2: 0,
    budget_remuneration_annee3: 0,

    budget_fonctionnement_annee1: 0,
    budget_fonctionnement_annee2: 0,
    budget_fonctionnement_annee3: 0,

    budget_depense_annee1: 0,
    budget_depense_annee2: 0,
    budget_depense_annee3: 0,

    total_budget_previsionnel: 0,

    depense_remuneration_annee1: 0,
    depense_remuneration_annee2: 0,
    depense_remuneration_annee3: 0,

    depense_fonctionnement_annee1: 0,
    depense_fonctionnement_annee2: 0,
    depense_fonctionnement_annee3: 0,

    depense_capital_annee1: 0,
    depense_capital_annee2: 0,
    depense_capital_annee3: 0,

    total_depense_reelles: 0,

    taux_realisation_annuel: 0,

    objectif_organisme: [],
    selectedObjectifs: [],

    taux_realisation_objectifs: 0,

    effectif_organique: 0,
    effectif_reel: 0,
  });
};


  const prepareFormData = (data: FormData): Record<string, string> => {
    const result: Record<string, string> = {};
    Object.entries(data).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        result[key] = value.join(','); // transforme le tableau en chaîne
      } else {
        result[key] = String(value);
      }
    });
    return result;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const flatFormData = prepareFormData(formData);

    const validationErrors = validateForm(flatFormData);
    setErrors(validationErrors);
    
    if (!isFormValid(validationErrors)) {
      showToast("Veuillez corriger les erreurs dans le formulaire", "error");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const result = await sendForm(formData);
      
      if (result.success) {
        showToast(result.message, "success");
        resetForm();
      } else {
        showToast(result.message, "error");
      }
    } catch (error) {
      console.error("Erreur inattendue:", error);
      showToast("Une erreur inattendue s'est produite", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // const [selectedObjectifs, setSelectedObjectifs] = useState<string[]>([]);
  const [objectifInput, setObjectifInput] = useState("");

  const handleAddObjectif = () => {
    const trimmed = objectifInput.trim();
    if (trimmed && !formData.objectif_organisme.includes(trimmed)) {
      setFormData(prev => ({
        ...prev,
        objectif_organisme: [...prev.objectif_organisme, trimmed]
      }));
      setObjectifInput("");
    }
  };

  const handleCheckObjectif = (objectif: string) => {
  setFormData(prev => {
    const currentSelected = prev.selectedObjectifs || [];
    const newSelected = currentSelected.includes(objectif)
      ? currentSelected.filter(o => o !== objectif)
      : [...currentSelected, objectif];
    
    return {
      ...prev,
      selectedObjectifs: newSelected
    };
  });
};

const calculateTauxObjectifs = (): number => {
  const total = formData.objectif_organisme.length;
  const atteints = (formData.selectedObjectifs || []).length; 
  if (total === 0) return 0;
  return (atteints / total) * 100;
};


  // const handleCheckObjectif = (objectif: string) => {
  //   setSelectedObjectifs(prev =>
  //     prev.includes(objectif)
  //       ? prev.filter(o => o !== objectif)
  //       : [...prev, objectif]
  //   );
  // };

  const calculateTotalBudgetPrevisionnel = () => {
    const fields = [
      'budget_remuneration_annee1',
      'budget_remuneration_annee2',
      'budget_remuneration_annee3',
      'budget_fonctionnement_annee1',
      'budget_fonctionnement_annee2',
      'budget_fonctionnement_annee3',
      'budget_depense_annee1',
      'budget_depense_annee2',
      'budget_depense_annee3'
    ];
    return fields
      .map(field => Number(formData[field]) || 0)
      .reduce((acc, val) => acc + val, 0)
      
  };

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      total_budget_previsionnel: calculateTotalBudgetPrevisionnel()
    }));
  }, [
    formData.budget_remuneration_annee1,
    formData.budget_remuneration_annee2,
    formData.budget_remuneration_annee3,
    formData.budget_fonctionnement_annee1,
    formData.budget_fonctionnement_annee2,
    formData.budget_fonctionnement_annee3,
    formData.budget_depense_annee1,
    formData.budget_depense_annee2,
    formData.budget_depense_annee3
  ]);

  const calculateTotalDepenseReelles = () => {
    const fields = [
      'depense_remuneration_annee1',
      'depense_remuneration_annee2',
      'depense_remuneration_annee3',
      'depense_fonctionnement_annee1',
      'depense_fonctionnement_annee2',
      'depense_fonctionnement_annee3',
      'depense_capital_annee1',
      'depense_capital_annee2',
      'depense_capital_annee3'
    ];
    return fields
      .map(field => Number(formData[field]) || 0)
      .reduce((acc, val) => acc + val, 0)
  };

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      total_depense_reelles: calculateTotalDepenseReelles()
    }));
  }, [
    formData.depense_remuneration_annee1,
    formData.depense_remuneration_annee2,
    formData.depense_remuneration_annee3,
    formData.depense_fonctionnement_annee1,
    formData.depense_fonctionnement_annee2,
    formData.depense_fonctionnement_annee3,
    formData.depense_capital_annee1,
    formData.depense_capital_annee2,
    formData.depense_capital_annee3
  ]);

  const calculateTauxRealisation = () => {
    const totalBudget = Number(formData.total_budget_previsionnel) || 0;
    const totalDepense = Number(formData.total_depense_reelles) || 0;

    if (totalBudget === 0) return 0;

    const taux = (totalDepense / totalBudget) * 100;
    return parseFloat(taux.toFixed(2) + " %");
  };

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      taux_realisation_annuel: calculateTauxRealisation()
    }));
  }, [
    formData.total_budget_previsionnel,
    formData.total_depense_reelles
  ]);


  useEffect(() => {
  setFormData(prev => ({
    ...prev,
    taux_realisation_objectifs: calculateTauxObjectifs()
  }));
}, [formData.objectif_organisme, formData.selectedObjectifs]);


  // États pour les inputs des missions
  const [missionOrganismeInput, setMissionOrganismeInput] = useState("");
  const [missionInstitutionInput, setMissionInstitutionInput] = useState("");

  // Fonctions pour ajouter des missions directement dans formData
  const handleAddMissionOrganisme = () => {
    const trimmed = missionOrganismeInput.trim();
    if (trimmed && !formData.mission_organisme.includes(trimmed)) {
      setFormData(prev => ({
        ...prev,
        mission_organisme: [...prev.mission_organisme, trimmed]
      }));
      setMissionOrganismeInput("");
    }
  };

  const handleAddMissionInstitution = () => {
    const trimmed = missionInstitutionInput.trim();
    if (trimmed && !formData.mission_institution.includes(trimmed)) {
      setFormData(prev => ({
        ...prev,
        mission_institution: [...prev.mission_institution, trimmed]
      }));
      setMissionInstitutionInput("");
    }
  };

  // Fonctions pour supprimer des missions
  const handleRemoveMissionOrganisme = (index: number) => {
    setFormData(prev => ({
      ...prev,
      mission_organisme: prev.mission_organisme.filter((_, i) => i !== index)
    }));
  };

  const handleRemoveMissionInstitution = (index: number) => {
    setFormData(prev => ({
      ...prev,
      mission_institution: prev.mission_institution.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className='w-3/4 h-full bg-gray-100 animate-fadeIn'>
      <Toast 
        message={toast.message} 
        type={toast.type} 
        show={toast.show} 
        onClose={closeToast} 
      />
      
      <div className='w-full h-full p-10'>
        <div className='flex items-center justify-between pb-10'>
          <h1 className='text-2xl font-bold text-gray-800'>Informations</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Déconnexion
          </button>
        </div> 
        <form 
          onSubmit={handleSubmit}
          className='flex flex-col gap-5 rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg'
        >
          <div id='infoPerso' className='flex flex-col gap-6'>
            <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
              Informations personnelles
            </p>
            
            <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Noms"
                  name="noms"
                  placeholder="Votre nom"
                  type="text"
                  value={formData.noms ?? ""}
                  onChange={handleChange}
                  required={true}
                  error={errors.noms}
                />
              </div>
              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Adresse Physique"
                  name="adresse_physique"
                  placeholder="Votre adresse"
                  type="text"
                  value={formData.adresse_physique?? ""}
                  required={true}
                  onChange={handleChange}
                  error={errors.adresse_physique}
                />
              </div>
            </div>
            
            <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Adresse mail"
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email?? ""}
                  onChange={handleChange}
                  required={true}
                  error={errors.email}
                />
              </div>
              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Numéro de téléphone"
                  name="numero_telephone"
                  type="tel"
                  placeholder="+123 456 7890"
                  value={formData.numero_telephone?? ""}
                  onChange={handleChange}
                  required={true}
                  error={errors.numero_telephone}
                />
              </div>
            </div>
          </div>
          
          <div id='infoMin' className='flex flex-col gap-6 mt-4'>
            <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
              Informations de l'organisme
            </p>
            
            <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
                <div className='w-full md:w-1/2'>
                  <FormInput
                    label="Intitulé de l'organisme"
                    name="nom_organisme"
                    placeholder="Nom de l'organisme"
                    type='text'
                    value={formData.nom_organisme?? ""}
                    onChange={handleChange}
                    error={errors.nom_organisme}
                    required={true}
                  />
                </div>
                <div className='w-full md:w-1/2'>
                <FormInput
                  label="Année de création de l'organisme"
                  name="annee_creation_organisme"
                  placeholder="Année de création de l'organisme"
                  type='number'
                  value={formData.annee_creation_organisme?? ""}
                  required={true}
                  
                  onChange={handleChange}
                  error={errors.annee_creation_organisme}
                />
              </div>
              {/* <div className='w-full md:w-1/2'>
                <FormInput
                  label="Documents légaux de l'organisme"
                  name="acte_creation_organisme"
                  placeholder="Documents légaux de l'organisme"
                  type='file'
                  accept=".pdf,.doc,.docx"
                  value={formData.acte_creation_organisme?? ""}
                  required={true}
                  
                  onChange={handleChange}
                  error={errors.acte_creation_organisme}
                />
              </div> */}
                
              <div className='w-full md:w-1/2'>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="ministere">
                  Rattachement institutionnel <span className="text-red-500">*</span>
                </label>
                <select
                  id="ministere"
                  name="nom_rattachement_institutionnel"
                  value={formData.nom_rattachement_institutionnel?? ""}
                  onChange={handleChange}
                  required
                  className={`w-full p-2 border rounded outline-none ${errors.nom_rattachement_institutionnel ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Sélectionnez un rattachement</option>
                  {ministries.map((min, idx) => (
                    <option key={idx} value={min.name?? ""}>
                      {min.name}
                    </option>
                  ))}
                  
                </select>
                {errors.nom_rattachement_institutionnel && (
                  <span className="text-red-500 text-sm">{errors.nom_rattachement_institutionnel}</span>
                )}
              </div>

              <div className='flex flex-col gap-4 mt-6 w-full'>
                <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
                  Missions de l'institution
                </p>
                <div className='flex gap-2'>
                  <FormInput
                    label="Ajouter une mission"
                    name="mission_institution_input"
                    placeholder="Nouvelle mission"
                    value={missionInstitutionInput}
                    type='text'
                    onChange={e => setMissionInstitutionInput(e.target.value)}
                    required={false}
                    error={errors.mission_institution}
                  />
                  <button
                    type="button"
                    onClick={handleAddMissionInstitution}
                    className="bg-blue-600 text-white h-10 mt-7 px-3 rounded hover:bg-blue-700"
                  >
                    Ajouter
                  </button>
                </div>
                <div className="mt-2">
                  <h2 className='font-semibold'>Liste des missions de l'institution</h2>
                  {formData.mission_institution.length > 0 && (
                    <ul className="list-disc list-inside space-y-2">
                      {formData.mission_institution.map((mission, idx) => (
                        <li key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                          <span>{mission}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveMissionInstitution(idx)}
                            className="text-red-600 hover:text-red-800 ml-2"
                          >
                            ✕
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Strategie sectorielle du ministère"
                  name="strategie_sectorielle_ministere"
                  placeholder="Stratégie sectorielle du ministère"
                  
                  type='text'
                  value={formData.strategie_sectorielle_ministere?? ""}
                  onChange={handleChange}
                  error={errors.strategie_sectorielle_ministere}
                  required={true}
                />
              </div>
   
          <div id='mission_organisme' className='flex flex-col gap-6 mt-6 w-full'>
            <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
              Missions de l'organisme
            </p>
            <div className='flex gap-2'>
              <FormInput
                label="Ajouter une mission"
                name="mission_organisme_input"
                placeholder="Nouvelle mission"
                value={missionOrganismeInput}
                type='text'
                onChange={e => setMissionOrganismeInput(e.target.value)}
                required={false}
                error={errors.mission_organisme}
              />
              <button
                type="button"
                onClick={handleAddMissionOrganisme}
                className="h-10 bg-blue-600 text-white px-3 mt-7 rounded hover:bg-blue-700"
              >
                Ajouter
              </button>
            </div>
            <div className="mt-2">
              <h2 className='font-semibold'>Liste des missions de l'organisme</h2>
              {formData.mission_organisme.length > 0 && (
                <ul className="list-disc list-inside space-y-2">
                  {formData.mission_organisme.map((mission, idx) => (
                    <li key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                      <span>{mission}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveMissionOrganisme(idx)}
                        className="text-red-600 hover:text-red-800 ml-2"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>    

          <div id='objectif_organisme' className='flex flex-col gap-6 mt-4'>
            <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
              Objectifs phares de l'organisme
            </p>
            <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
              <div className='w-full md:w-1/2 flex items-center gap-2'>
                <FormInput
                  label='Ajouter un objectif'
                  name="objectif_organisme_input"
                  placeholder="Nouvel objectif"
                  value={objectifInput}
                  type='text'
                  onChange={e => setObjectifInput(e.target.value)}
                  required={false}
                  error={errors.objectif_organisme}
                />
                <button
                  type="button"
                  onClick={handleAddObjectif}
                  className="w-20 h-10 mt-7 bg-blue-600 text-white px-3 rounded hover:bg-blue-700"
                >
                  Ajouter
                </button>
              </div>
              <div id='list_objectif_organisme' className="w-full mt-2">
                <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>Liste des objectifs (Veuillez séléctionner les objectifs atteints)</p>
                {formData.objectif_organisme.length > 0 && (
                  <div className="flex flex-col gap-2 pt-5">
                    {formData.objectif_organisme.map((obj, idx) => (
                      <label key={idx} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={(formData.selectedObjectifs || []).includes(obj)}
                          onChange={() => handleCheckObjectif(obj)}
                        />
                        {obj}
                      </label>
                    ))}
                  </div>
                )}
                {formData.selectedObjectifs.length > 0 && (
                  <div className="mt-4">
                    <p className="font-semibold text-blue-700 mb-2">Objectifs atteints </p>
                      <ul className="list-disc list-inside text-slate-700 flex flex-col gap-2">
                        {formData.selectedObjectifs.map((obj, idx) => (
                          <li key={idx}>{obj}</li>
                        ))}
                      </ul>
                  </div>
                )}
              </div>
              <div className='w-full md:w-1/2'>
                  <FormInput
                    name="taux_realisation_objectifs"
                    placeholder="Taux de réalisation des objectifs"
                    value={formData.taux_realisation_objectifs.toString() ?? ""}
                    type='text'
                    onChange={handleChange}
                    disabled={true}
                    hidden={false}
                    error={errors.taux_realisation_objectifs}
                  />
              </div>
            </div>
          </div>

              <div id='budget_previsionnel' className='w-full flex flex-col gap-6 mt-4'>
                <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>Budget prévisionnel annuel</p>
                <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
                  <div className='w-full md:w-1/2 my-2 flex gap-2'>
                        <FormInput
                          label='1. Rémunération'
                          name="budget_remuneration_annee1"
                          placeholder="Année 1"
                          type='number'
                          value={formData.budget_remuneration_annee1.toString()?? ""}
                          required={true}
                          className='absolute w-1/3'
                          onChange={handleChange}
                          error={errors.budget_remuneration_annee1}
                        />
                        <FormInput
                          name="budget_remuneration_annee2"
                          placeholder="Année 2"
                          type='number'
                          value={formData.budget_remuneration_annee2.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.budget_remuneration_annee2}
                        />
                        <FormInput
                          name="budget_remuneration_annee3"
                          placeholder="Année 3"
                          type='number'
                          value={formData.budget_remuneration_annee3.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.budget_remuneration_annee3}
                        />
                  </div>
                  <div className='w-full md:w-1/2 my-2 flex gap-2'>
                        <FormInput
                          label='2. Fonctionnement'
                          name="budget_fonctionnement_annee1"
                          placeholder="Année 1"
                          type='number'
                          value={formData.budget_fonctionnement_annee1.toString()?? ""}
                          required={true}
                          className='absolute w-1/3'
                          onChange={handleChange}
                          error={errors.budget_fonctionnement_annee1}
                        />
                        <FormInput
                          name="budget_fonctionnement_annee2"
                          placeholder="Année 2"
                          type='number'
                          value={formData.budget_fonctionnement_annee2.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.budget_fonctionnement_annee2}
                        />
                        <FormInput
                          name="budget_fonctionnement_annee3"
                          placeholder="Année 3"
                          type='number'
                          value={formData.budget_fonctionnement_annee3.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.budget_fonctionnement_annee3}
                        />
                  </div>
                  <div className='w-full md:w-1/2 my-2 flex gap-2'>
                    <FormInput
                      label='Dépenses en capital'
                      name="budget_depense_annee1"
                      placeholder="Année 1"
                      type='number'
                      value={formData.budget_depense_annee1.toString()?? ""}
                      required={true}
                      className='absolute w-1/3'    
                      onChange={handleChange}
                      error={errors.budget_depense_annee1}
                    />
                    <FormInput
                      name="budget_depense_annee2"
                      placeholder="Année 2"
                      type='number'
                      value={formData.budget_depense_annee2.toString()?? ""}
                      required={false}
                      className='absolute mt-5 w-full'
                      onChange={handleChange}
                      error={errors.budget_depense_annee2}
                    />

                    <FormInput
                      name="budget_depense_annee3"
                      placeholder="Année 3"
                      type='number'
                      value={formData.budget_depense_annee3.toString()?? ""}
                      required={false}
                      className='absolute mt-5 flex justify-end w-full '
                      onChange={handleChange}
                      error={errors.budget_depense_annee3}
                    />
                  </div>
                  <div className='w-full md:w-1/2'>
                    <FormInput
                      name="total_budget_previsionnel"
                      placeholder="Total du budget previsionnel"
                      value={formData.total_budget_previsionnel.toString() ?? ""}
                      type='text'
                      onChange={handleChange}
                      disabled={true}
                      error={errors.total_budget_previsionnel}
                    />
                  </div>
                </div>
              </div>

              <div className='w-full flex flex-col gap-6 mt-4'>
                <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>Dépenses réelles annuelles</p>
                <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
                  <div className='w-full md:w-1/2 my-2 flex gap-2'>
                        <FormInput
                          label='1. Rémunération'
                          name="depense_remuneration_annee1"
                          placeholder="Année 1"
                          type='number'
                          value={formData.depense_remuneration_annee1.toString()?? ""}
                          required={true}
                          className='absolute w-1/3'
                          onChange={handleChange}
                          error={errors.depense_remuneration_annee1}
                        />
                        <FormInput
                          name="depense_remuneration_annee2"
                          placeholder="Année 2"
                          type='number'
                          value={formData.depense_remuneration_annee2.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.depense_remuneration_annee2}
                        />
                        <FormInput
                          name="depense_remuneration_annee3"
                          placeholder="Année 3"
                          type='number'
                          value={formData.depense_remuneration_annee3.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.depense_remuneration_annee3}
                        />
                  </div>
                  <div className='w-full md:w-1/2 my-2 flex gap-2'>
                        <FormInput
                          label='2. Fonctionnement'
                          name="depense_fonctionnement_annee1"
                          placeholder="Année 1"
                          type='number'
                          value={formData.depense_fonctionnement_annee1.toString()?? ""}
                          required={true}
                          className='absolute w-1/3'
                          onChange={handleChange}
                          error={errors.depense_fonctionnement_annee1}
                        />
                        <FormInput
                          name="depense_fonctionnement_annee2"
                          placeholder="Année 2"
                          type='number'
                          value={formData.depense_fonctionnement_annee2.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.depense_fonctionnement_annee2}
                        />
                        <FormInput
                          name="depense_fonctionnement_annee3"
                          placeholder="Année 3"
                          type='number'
                          value={formData.depense_fonctionnement_annee3.toString()?? ""}
                          required={false}
                          className='absolute mt-5 flex justify-end w-full'
                          onChange={handleChange}
                          error={errors.depense_fonctionnement_annee3}
                        />
                  </div>
                  <div className='w-full md:w-1/2 my-2 flex gap-2'>
                    <FormInput
                      label='Dépenses en capital'
                      name="depense_capital_annee1"
                      placeholder="Année 1"
                      type='number'
                      value={formData.depense_capital_annee1.toString()?? ""}
                      required={true}
                      className='absolute w-1/3'    
                      onChange={handleChange}
                      error={errors.depense_capital_annee1}
                    />
                    <FormInput
                      name="depense_capital_annee2"
                      placeholder="Année 2"
                      type='number'
                      value={formData.depense_capital_annee2.toString()?? ""}
                      required={false}
                      className='absolute mt-5 w-full'
                      onChange={handleChange}
                      error={errors.depense_capital_annee2}
                    />

                    <FormInput
                      name="depense_capital_annee3"
                      placeholder="Année 3"
                      type='number'
                      value={formData.depense_capital_annee3.toString()?? ""}
                      required={false}
                      className='absolute mt-5 flex justify-end w-full '
                      onChange={handleChange}
                      error={errors.depense_capital_annee3}
                    />
                  </div>
                  <div className='w-full md:w-1/2'>
                    <FormInput
                      name="total_depense_reelles"
                      placeholder="Total de dépenses réelles"
                      value={formData.total_depense_reelles.toString() ?? ""}
                      type='text'
                      onChange={handleChange}
                      disabled={true}
                      error={errors.total_depense_reelles}
                    />
                  </div>
                </div>
                <div id='taux' className='flex flex-col gap-6 mt-4'>
                  <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
                    Taux de réalisation annuel
                  </p>
                  
                  <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
                    <div className='w-full md:w-1/2'>
                        <FormInput
                          name="taux_realisation_annuel"
                          placeholder="Taux de réalisation annuel"
                          value={formData.taux_realisation_annuel.toString() ?? ""}
                          type='text'
                          onChange={handleChange}
                          disabled={true}
                          error={errors.taux_realisation_annuel}
                        />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div id='personel' className='flex flex-col gap-6 mt-4'> 
            <p className='font-roboto text-xl font-semibold leading-10 text-gray-700 border-b pb-2'>
              Personnel de l'organisme
            </p>
            
            <div className='flex flex-wrap items-start justify-center mb-2 gap-4'>
              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Effectif organique"
                  name="effectif_organique"
                  placeholder="Effectif organique"
                  value={formData.effectif_organique.toString() ?? ""}
                  type="text"
                  onChange={handleChange}
                  required={true}
                  error={errors.effectif_organique}
                />
              </div>
              <div className='w-full md:w-1/2'>
                <FormInput
                  label="Effectif réel"
                  name="effectif_reel"
                  placeholder="Effectif réel"
                  value={formData.effectif_reel.toString() ?? ""}
                  type="number"
                  required={true}
                  onChange={handleChange}
                  error={errors.effectif_reel}
                />
              </div>
            </div>
          </div>

          <div className='flex items-center justify-end mt-6'>
            <LoadingButton
              loading={isSubmitting}
              text="Enregistrer"
              loadingText="Enregistrement..."
              className="transform hover:scale-105 transition-transform"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;