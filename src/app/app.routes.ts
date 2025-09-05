import { Routes } from '@angular/router';
import { AutenticarUsuario } from './pages/autenticar-usuario/autenticar-usuario';
import { CriarUsuario } from './pages/criar-usuario/criar-usuario';
import { ConsultarFinancas } from './pages/consultar-financas/consultar-financas';
import { CadastrarCategorias } from './pages/cadastrar-categorias/cadastrar-categorias';
import { CadastrarFinancas } from './pages/cadastrar-financas/cadastrar-financas';
import { EditarFinancas } from './pages/editar-financas/editar-financas';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        /* rota de navegação da página de autenticação */
        path: 'autenticar-usuario', component: AutenticarUsuario
    },
    {
        /* rota de navegação da página de cadastro */
        path: 'criar-usuario', component: CriarUsuario
    },
    {
        /* rota de navegação da página de consulta de finanças */  
        path: 'consultar-financas', component: ConsultarFinancas, canActivate: [AuthGuard]
    },
    {
        /* rota de navegação da página de cadastro de categorias */  
        path: 'cadastrar-categorias', component: CadastrarCategorias, canActivate: [AuthGuard]
    },
    {
        /* rota de navegação da página de cadastro de finanças */  
        path: 'cadastrar-financas', component: CadastrarFinancas, canActivate: [AuthGuard]
    },
    {
        /* rota de navegação da página de edição de finanças */  
        path: 'editar-financas/:id', component: EditarFinancas, canActivate: [AuthGuard]
    },
    {
        /* definie a rota inicial do projeto */
        path: '', pathMatch: 'full', redirectTo: '/autenticar-usuario'
    }
];
