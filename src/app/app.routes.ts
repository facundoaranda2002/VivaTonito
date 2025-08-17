import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "aboutme",
        loadComponent: () => import('./components/aboutme/aboutme.component').then(m=>m.AboutmeComponent),
    },
    {
        path: "libros",
        loadComponent: () => import('./components/libros/libros.component').then(m=>m.LibrosComponent),
    },
    {
        path: "vinoacontar",
        loadComponent: () => import('./components/libros/vinoacontar/vinoacontar.component').then(m=>m.VinoacontarComponent),
    },
    {
        path: "antologiacriolla",
        loadComponent: () => import('./components/libros/antologiacriolla/antologiacriolla.component').then(m=>m.AntologiacriollaComponent),
    },
    {
         path: "antologiacriolla2",
        loadComponent: () => import('./components/libros/antologiacriolla2/antologiacriolla2.component').then(m=>m.Antologiacriolla2Component),
    },
    {
        path: "chabuca",
        loadComponent: () => import('./components/libros/chabuca/chabuca.component').then(m=>m.ChabucaComponent),
    },
    {
        path: "grabaciones",
        loadComponent: () => import('./components/grabaciones/grabaciones.component').then(m=>m.GrabacionesComponent),
    },
    {
        path: "florazul",
        loadComponent: () => import('./components/grabaciones/florazul/florazul.component').then(m=>m.FlorazulComponent),
    },
    {
        path: "periodismo",
        loadComponent: () => import('./components/periodismo/periodismo.component').then(m=>m.PeriodismoComponent),
    },
    {
        path: "viajes",
        loadComponent: () => import('./components/viajes/viajes.component').then(m=>m.ViajesComponent),
    },
    {
        path: "familia",
        loadComponent: () => import('./components/familia/familia.component').then(m=>m.FamiliaComponent),
    },
    {
        path: "notas",
        loadComponent: () => import('./components/notas/notas.component').then(m=>m.NotasComponent),
    },
    {
        path: '',
        loadComponent: () => import('./components/aboutme/aboutme.component').then(m=>m.AboutmeComponent),
    },
    {
        path: '**', // ¿estoy en 'CUALQUIER RUTA'?
        loadComponent: () => import('./components/aboutme/aboutme.component').then(m=>m.AboutmeComponent),
    },
];
