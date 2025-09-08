export interface HeroData {
  badge: {
    icon: string;
    text: string;
  };
  title: {
    main: string;
    highlight: string;
  };
  description: string;
  buttons: {
    primary: {
      text: string;
      action: string;
    };
    secondary: {
      text: string;
      action: string;
    };
  };
  valuePropositions: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

export interface ServiceData {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface FeaturesData {
  badge: {
    icon: string;
    text: string;
  };
  title: string;
  description: string;
  tabs: {
    clients: {
      title: string;
      subtitle: string;
      services: ServiceData[];
    };
    salesReps: {
      title: string;
      subtitle: string;
      services: ServiceData[];
    };
    investors: {
      title: string;
      subtitle: string;
      services: ServiceData[];
    };
  };
}

export interface WaitlistData {
  badge: {
    icon: string;
    text: string;
  };
  title: string;
  description: string;
  tabs: {
    client: {
      title: string;
      subtitle: string;
      description: string;
      interests: string[];
    };
    salesRep: {
      title: string;
      subtitle: string;
      description: string;
      interests: string[];
    };
    investor: {
      title: string;
      subtitle: string;
      description: string;
      interests: string[];
    };
  };
}

export interface FooterData {
  company: {
    name: string;
    description: string;
    social: Array<{
      name: string;
      icon: string;
      url: string;
    }>;
  };
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
  };
  links: {
    quickLinks: Array<{
      name: string;
      href: string;
    }>;
    services: Array<{
      name: string;
      href: string;
    }>;
  };
  contact: {
    address: string;
    phone: string;
    email: string;
  };
  legal: Array<{
    name: string;
    href: string;
  }>;
}