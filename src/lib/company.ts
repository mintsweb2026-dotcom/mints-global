export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  designationNote?: string;
  image: string;
  fallbackImage: string;
  linkedin?: string;
}

export const COMPANY_INFO = {
  name: 'Mints Global',
  legalName: 'Mints Global',
  website: 'https://www.mintsglobal.ae',
  email: 'info@mintsglobal.ae',
  securityEmail: 'info@mintsglobal.ae',
  uaePhoneDisplay: '+971 50 294 3916',
  uaePhoneHref: 'tel:+971502943916',
  ukPhoneDisplay: '+44 7899 727950',
  ukPhoneHref: 'tel:+447899727950',
  whatsappHref: 'https://wa.me/971502943916',
  dubaiAddress: 'Office #315, 3rd Floor, Bank Street Building, Bur Dubai, Dubai, United Arab Emirates',
  businessHours: 'Monday – Friday, 09:00 – 18:00 GST',
  social: {
    linkedin: 'https://www.linkedin.com/company/mints-dubai',
    instagram: 'https://www.instagram.com/mints.global/',
    facebook: 'https://www.facebook.com/mintsglobal',
  },
} as const;

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'arya-lakshmi',
    name: 'Arya Lakshmi',
    designation: 'Chief Executive Officer',
    image: '/executives/Arya Lakshmi_ceo.jpg-800w.webp',
    fallbackImage: '/executives/Arya Lakshmi_ceo.jpg.jpeg',
  },
  {
    id: 'anand-binu-arjun',
    name: 'Anand Binu Arjun',
    designation: 'Chief Technical Officer',
    image: '/executives/anand binu arjun_Cheif technical officer-800w.webp',
    fallbackImage: '/executives/anand binu arjun_Cheif technical officer.png',
  },
  {
    id: 'jishnu-das',
    name: 'Jishnu Das',
    designation: 'Chief Client Officer',
    image: '/executives/Jishnu Das _Cheif client officer-800w.webp',
    fallbackImage: '/executives/Jishnu Das _Cheif client officer.png',
  },
  {
    id: 'razal-basheer',
    name: 'Razal Basheer',
    designation: 'Creative Director',
    image: '/executives/Razal Basheer _Creative director.JPG-800w.webp',
    fallbackImage: '/executives/Razal Basheer _Creative director.JPG.jpeg',
  },
];
