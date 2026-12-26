import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Participants } from "./components/admin/participants";
import { Register } from "./components/register";
import { Login } from "./components/login";
import { UseAuth } from "./context/auth-context";
import { Votations } from "./components/admin/votations";
import { PainelVotation } from "./components/admin/painel-votation";
import { Vote } from "./components/vote/vote";
import { AdminHome } from "./components/admin/admin-home";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = UseAuth()

  if (isLoading) return null

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = UseAuth()

  if (isLoading) return null

  // Se já está autenticado, redireciona para admin
  return isAuthenticated ? <Navigate to="/admin" replace /> : <>{children}</>
}

export function App() {
  return (
    <div className="w-full m-auto">
      <BrowserRouter>
        <Routes>
          {/* rota principal redireciona para login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* rotas publicas -> redirecionam para admin se ja logado */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          
          <Route path="/votacao/:id" element={
              <Vote />
          } />

          {/* Rotas protegidas */}
          <Route path="/admin" element={
            <PrivateRoute>
              <AdminHome />
            </PrivateRoute>
          } />
          
          <Route path="/participants" element={
            <PrivateRoute>
              <Participants />
            </PrivateRoute>
          } />

           <Route path="/votations" element={
            <PrivateRoute>
              <Votations />
            </PrivateRoute>
          } />

          <Route path="/painel-votation/:id" element={
            <PrivateRoute>
              <PainelVotation />
            </PrivateRoute>
          } />

        </Routes>
      </BrowserRouter>
    </div>
  )
}