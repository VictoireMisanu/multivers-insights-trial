import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Users, BarChart3, Map, Building, FileText, Target, TrendingUp, Award, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SidebarProps {
  className?: string;
  onUsersListClick?: () => void;
  // onRecensementClick?: () => void;
  onInformationClick?: () => void;
  onFormClick?: () => void;
  onStructureListClick?: () => void;
  onRecensementClick?: () => void;
  onPertinenceClick?: () => void;
  onRedondanceClick?: () => void;
  onEvaluationBudgetaireClick?: () => void;
  onMesurerEfficaciteClick?: () => void;
  onEvaluerEfficenceClick?: () => void;
  onDiminutionPoidsClick?: () => void;
  onAmeliorationCoherenceClick?: () => void;
  onRenforcementPerformanceClick?: () => void;
  onClassificationStructuresClick?: () => void;
}

export default function Sidebar({ 
  className = "", 
  onUsersListClick,
  onInformationClick,
  onFormClick,
  onStructureListClick,
  onRecensementClick,
  onPertinenceClick,
  onRedondanceClick,
  onEvaluationBudgetaireClick,
  onMesurerEfficaciteClick,
  onEvaluerEfficenceClick,
  onDiminutionPoidsClick,
  onAmeliorationCoherenceClick,
  onRenforcementPerformanceClick,
  onClassificationStructuresClick
}: SidebarProps) {
  const [isAnalysesOpen, setIsAnalysesOpen] = useState(false);
  const [isCartographieOpen, setIsCartographieOpen] = useState(false);
  const [isEvaluationOpen, setIsEvaluationOpen] = useState(false);
  const [isResultatsOpen, setIsResultatsOpen] = useState(false);

  const toggleAnalyses = () => {
    setIsAnalysesOpen(!isAnalysesOpen);
    if (onInformationClick) {
      onInformationClick();
    }
  };

  const toggleCartographie = () => {
    setIsCartographieOpen(!isCartographieOpen);
    if (onFormClick) {
      onFormClick();
    }
  };

  const toggleEvaluation = () => {
    setIsEvaluationOpen(!isEvaluationOpen);
  };

  const toggleResultats = () => {
    setIsResultatsOpen(!isResultatsOpen);
  };

  return (
    <div id='sidebar' className={`shadow-lg border-r border-gray-200 overflow-y-auto ${className}`}>
      {/* Logo Section */}
      <div className='flex items-center justify-center h-16 '>
        <Link to="/" className='flex items-center gap-2 text-white font-extrabold text-2xl'>
          <span>Multivers</span>
        </Link>
      </div>
      {/* Navigation Body */}
      <div id='body' className='flex flex-col w-full px-4 py-6 space-y-2'>

        {/* Cartographie Dropdown */}
        <div id='cartographie' className='w-full'>
          <button 
            onClick={toggleCartographie} 
            className={`w-full h-12 flex items-center justify-between px-4 text-white hover:bg-simpleGray/10 hover:text-blue-600 rounded-lg transition-all duration-200 group ${
              isCartographieOpen ? 'bg-black/30 text-blue-600' : ''
            }`}
          >
            <div className='flex items-center gap-3'>
              <Map className={`w-5 h-5 ${isCartographieOpen ? 'text-blue-600' : 'group-hover:text-blue-600'}`} />
              <span className='text-base font-medium'>Cartographie</span>
            </div>
            <div className={`transition-transform duration-200 ${isCartographieOpen ? 'rotate-90' : ''}`}>
              <ChevronRight className={`w-4 h-4 ${isCartographieOpen ? 'text-blue-600' : 'text-white'}`} />
            </div>
          </button>

          {/* Cartographie Dropdown Content */}
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isCartographieOpen ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className='pl-8 pt-2 space-y-1'>
              <button
                onClick={onStructureListClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <Building className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span className='text-sm font-medium text-white'>Liste des structures</span>
              </button>
              <div
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <FileText className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <button onClick={onRecensementClick} className='text-sm font-medium text-white'>Recensement</button>
              </div>
            </div>
          </div>
        </div>

        {/* Analyses Dropdown */}
        <div id='analyses' className='w-full'>
          <button 
            onClick={toggleAnalyses} 
            className={`w-full h-12 flex items-center justify-between px-4 text-white hover:bg-simpleGray/10 hover:text-blue-600 rounded-lg transition-all duration-200 group ${
              isAnalysesOpen ? 'bg-black/30 text-blue-600' : ''
            }`}
          >
            <div className='flex items-center gap-3'>
              <BarChart3 className={`w-5 h-5 ${isAnalysesOpen ? 'text-blue-600' : 'group-hover:text-blue-600'}`} />
              <span className='text-base font-medium'>Analyses</span>
            </div>
            <div className={`transition-transform duration-200 ${isAnalysesOpen ? 'rotate-90' : ''}`}>
              <ChevronRight className={`w-4 h-4 ${isAnalysesOpen ? 'text-blue-600' : 'text-white'}`} />
            </div>
          </button>

          {/* Analyses Dropdown Content */}
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isAnalysesOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className='pl-8 pt-2 space-y-1'>
              <div
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <Target className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <button onClick={onPertinenceClick} className='text-sm font-medium text-white text-nowrap'>Pertinence des missions</button>
              </div>
              <button
                onClick={onRedondanceClick}
                className='w-full h-10 flex items-center gap-3 px-2 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <Layers className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span className='text-sm font-medium text-white text-nowrap'>Redondance des missions</span>
              </button>
              {/* <button
                onClick={onEvaluationBudgetaireClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <TrendingUp className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span className='text-sm font-medium text-white'>Évaluation budgétaire</span>
              </button> */}
            </div>
          </div>
        </div>

        {/* Évaluation Dropdown */}
        <div id='evaluation' className='w-full'>
          <button 
            onClick={toggleEvaluation} 
            className={`w-full h-12 flex items-center justify-between px-4 text-white hover:bg-simpleGray/10 hover:text-blue-600 rounded-lg transition-all duration-200 group ${
              isEvaluationOpen ? 'bg-black/30 text-blue-600' : ''
            }`}
          >
            <div className='flex items-center gap-3'>
              <Award className={`w-5 h-5 ${isEvaluationOpen ? 'text-blue-600' : 'group-hover:text-blue-600'}`} />
              <span className='text-base font-medium'>Évaluation</span>
            </div>
            <div className={`transition-transform duration-200 ${isEvaluationOpen ? 'rotate-90' : ''}`}>
              <ChevronRight className={`w-4 h-4 ${isEvaluationOpen ? 'text-blue-600' : 'text-white'}`} />
            </div>
          </button>

          {/* Évaluation Dropdown Content */}
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isEvaluationOpen ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className='pl-8 pt-2 space-y-1'>
              <button
                onClick={onMesurerEfficaciteClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <Target className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span className='text-sm font-medium text-white'>Mesurer l'efficacité</span>
              </button>
              <button
                onClick={onEvaluerEfficenceClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <TrendingUp className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span className='text-sm font-medium text-white'>Évaluer l'efficience</span>
              </button>
            </div>
          </div>
        </div>

 {/* Classification des structures Button */}
        <div id='classification' className='w-full'>
          <button 
            onClick={onClassificationStructuresClick} 
            className='w-full h-12 flex items-center gap-3 px-4 text-white hover:bg-simpleGray/10 hover:text-blue-600 rounded-lg transition-all duration-200 group'
          >
            <Layers className='w-5 h-5 group-hover:text-blue-600' />
            <span title='Classification des structures' className='text-base font-medium'>Classification</span>
          </button>
        </div>

        {/* Résultats Attendus Dropdown */}
        {/* <div id='resultats_attendus' className='w-full'>
          <button 
            onClick={toggleResultats} 
            className={`w-full h-12 flex items-center justify-between px-4 text-white hover:bg-simpleGray/10 hover:text-blue-600 rounded-lg transition-all duration-200 group ${
              isResultatsOpen ? 'bg-blue-50 text-blue-600' : ''
            }`}
          >
            <div className='flex items-center gap-3'>
              <TrendingUp className={`w-5 h-5 ${isResultatsOpen ? 'text-blue-600' : 'group-hover:text-blue-600'}`} />
              <span className='text-base font-medium'>Résultats Attendus</span>
            </div>
            <div className={`transition-transform duration-200 ${isResultatsOpen ? 'rotate-90' : ''}`}>
              <ChevronRight className={`w-4 h-4 ${isResultatsOpen ? 'text-blue-600' : 'text-white'}`} />
            </div>
          </button>

          
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isResultatsOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className='pl-8 pt-2 space-y-1'>
              <button
                onClick={onDiminutionPoidsClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <TrendingUp className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span title='Diminution du poids budgétaire' className='text-sm font-medium text-white'>Diminution</span>
              </button>
              <button
                onClick={onAmeliorationCoherenceClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <Building className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span title='Amélioration de la cohérence institutionnelle' className='text-sm font-medium text-white'>Amélioration</span>
              </button>
              <button
                onClick={onRenforcementPerformanceClick}
                className='w-full h-10 flex items-center gap-3 px-4 text-gray-600 hover:bg-simpleGray/10 hover:text-gray-800 rounded-md transition-all duration-200 group'
              >
                <Award className='w-4 h-4 text-gray-400 group-hover:text-gray-600' />
                <span title='Renforcement de la performance globale' className='text-sm font-medium text-white'>Renforcement</span>
              </button>
            </div>
          </div>
        </div> */}

        {/* Utilisateurs Button */}
        <div id='users' className='w-full'>
          <button 
            onClick={onUsersListClick} 
            className='w-full h-12 flex items-center gap-3 px-4 text-white hover:bg-simpleGray/10 hover:text-blue-600 rounded-lg transition-all duration-200 group'
          >
            <Users className='w-5 h-5 group-hover:text-blue-600' />
            <span className='text-base font-medium'>Utilisateurs</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full h-16 flex items-center justify-center border-t border-gray-100 pt-5">
        <p className="text-white text-xs text-center px-4">
          © 2025 By{' '}
          <a 
            href="https://www.multivers.tech/" 
            target="_blank" 
            rel="noopener noreferrer"
            className='text-white hover:text-blue-800 hover:underline transition-colors duration-200'
          >
            Multivers Technologies
          </a>
          .
        </p> 
      </div>
    </div>
  );
}