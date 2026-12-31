// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    interface LayoutData {
      title: string;
      parentPage: ParentPage;
      breadcrumbs: string[];
    }
    // interface PageState {}
    // interface Platform {}
  }
}

export {};
