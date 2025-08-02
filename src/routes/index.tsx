import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Users from "../pages/user/users";
import  Sidebar  from "../components/sideBar/sidebar";

import  Structure from "../pages/listStructures/info";

import  Pertinence from "../pages/pertinenceMissions/info"
import  Redondance from "../pages/redondanceMissions/info"

import  EvaluationBudget from "../pages/evaluationBudget/info"

import MesureEfficacite from "../pages/Mesurerefficacite/info"
import EvaluerEfficience from "../pages/EvaluerEfficience/info"

import Classification from "../pages/Classification/info"
import { useState } from "react";
import { Login } from "../pages/logIn/login";
import Form from "../pages/form/form";
import ProtectedRoute from "./protectedRoutes";

const AppRoutes = () => {

    const [userRole, setUserRole] = useState<string | undefined>(() => {
        return localStorage.getItem("userRole") || undefined;
    });

    const navigate = useNavigate();
    const location = useLocation();
    
    
    const hideSidebar = location.pathname === "/";

    return (
        <div className="flex gap-0">
            {!hideSidebar && (
            <Sidebar 

                onStructureListClick={() => navigate('/liststructures')}
                onRecensementClick={() => navigate('/form')}

                onPertinenceClick={() => navigate('/pertinencemissions')}
                onRedondanceClick={() => navigate('/redondancecemissions')}
                onEvaluationBudgetaireClick={() => navigate('/evaluationbudget')}
               
                onMesurerEfficaciteClick={() => navigate('/mesurerefficacite')}
                onEvaluerEfficenceClick={() => navigate('/evaluerefficience')}

                onClassificationStructuresClick={() =>navigate('/classificstructure')}

                 onUsersListClick={() => navigate('/createaccount')}
                className='w-3/12 h-screen flex flex-col gap-16 items-center p-6 bg-slate-500'
            />
            )}
            <Routes>
                <Route index path="/" element={<Login setUserRole={setUserRole}/>} />
                <Route
                    path="liststructures"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["user"]} >
                        <Structure />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="form"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["admin"]}>
                        <Form/>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="createaccount"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <Users/>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="liststructures"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <Structure />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="pertinencemissions"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <Pertinence />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="redondancecemissions"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <Redondance />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="evaluationbudget"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <EvaluationBudget />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="mesurerefficacite"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <MesureEfficacite />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="evaluerefficience"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <EvaluerEfficience />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="classificstructure"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <Classification />
                        </ProtectedRoute>
                    }
                />
                {/* <Route
                    path="classificstructure"
                    element={
                        <ProtectedRoute userRole={userRole} allowedRoles={["superadmin"]}>
                        <Classification />
                        </ProtectedRoute>
                    }
                /> */}
            </Routes>
        </div>
    );
}

export default AppRoutes;