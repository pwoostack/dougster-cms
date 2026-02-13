import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_seos';
  info: {
    displayName: 'SEO';
    icon: 'arrowUp';
  };
  attributes: {
    Meta_Description: Schema.Attribute.Text;
    Meta_Titre: Schema.Attribute.String;
  };
}

export interface GlobalShared extends Struct.ComponentSchema {
  collectionName: 'components_global_shareds';
  info: {
    displayName: 'Shared';
  };
  attributes: {};
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global.seo': GlobalSeo;
      'global.shared': GlobalShared;
    }
  }
}
