export type RootStackParamList = {
    Welcome: undefined;
    Login: undefined;
    SignUp: undefined;
    Home: undefined;
    BookDetails: { bookId: string };
    Profile: undefined;
    Settings: undefined;
    CompanySelection: { phoneNumber: string; countryCode: string };
    CreateBusiness: undefined;
    OTPVerification: { phoneNumber: string; countryCode: string };
    Onboarding: { phoneNumber?: string; countryCode?: string };
    Dashboard: undefined;
    More: undefined;
    CompanyDetails: undefined;
  };
  
  declare global {
    namespace ReactNavigation {
      interface RootParamList extends RootStackParamList {}
    }
  }