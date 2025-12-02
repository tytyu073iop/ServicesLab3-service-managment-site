export interface Argument {
  ID: number;
  argumentNumber: number;
  argumentName: string;
  argumentType: string;
  isRequired: boolean;
  methodID: number;
}

export interface Method {
  ID: number;
  methodName: string;
  price: number;
  isPrivate: boolean;
  serviceModelID: number;
  arguments: Argument[];
}

export interface Service {
  ID: number;
  serviceName: string;
  methods: Method[];
}