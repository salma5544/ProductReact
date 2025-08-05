export interface Product {
  id: string;
  name: string;
  price: number;
  components: Component[];
}

export interface Component {
  id: string;
  name: string;
  quantity: number;
  subcomponents: Subcomponent[];
}

export interface Subcomponent {
  id: string;
  name: string;
  material: string;
  notes?: string;
  count: number;
  detailSize: Size;
  cuttingSize: Size;
  finalSize: Size;
  veneerLayer: {
    inner: string;
    outer: string;
  };
}

export interface Size {
  length: number;
  width: number;
  thickness: number;
}
