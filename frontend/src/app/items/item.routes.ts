import { Routes } from "@angular/router";
import { ItemDetailPage } from "./pages/item-detail-page/item-detail-page";
import { ItemEditorPage } from "./pages/item-editor-page/item-editor-page";
import { ItemListPage } from "./pages/item-list-page/item-list-page";

export const itemRoutes: Routes = [
    { path: 'items/new', component: ItemEditorPage },
    { path: 'item/:id/edit', component: ItemEditorPage },
    { path: 'item/:id', component: ItemDetailPage },
    { path: 'items', component: ItemListPage },
];