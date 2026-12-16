import { withBase } from '@/utils/paths';

export const profile = {
  name: 'Juan Cruz',
  age: 35,
  location: 'Argentina',
  brand: 'Portfolio viajero',
  headline: 'Sobre mí',
  subtitle:
    'Soy docente y analista de sistemas. Estoy abierto a oportunidades de trabajo, colaboración o voluntariado. Tengo base en mantenimiento/electricidad y tecnología, con la mejor predisposición para aprender y ayudar en lo que haga falta.',
  availability: 'Abierto a oportunidades',
  // Datos de contacto
  whatsappNumber: '5492494481402', // Formato internacional sin + ni espacios
  whatsappMessage:
    'Hola Juan! Vi tu portfolio y me gustaría consultarte por una posible oportunidad.',
  instagramUrl: 'https://instagram.com/jc.membrilla',
  instagramHandle: '@jc.membrilla',
  email: 'membrillajc@gmail.com',
  cvUrl: withBase('/cv-juan-cruz.pdf'),
} as const;

export const whatsappLink = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export const shareMessage = `Hola! Soy Juan Cruz, docente y analista de sistemas (Argentina).

Estoy abierto a oportunidades de trabajo, colaboración o voluntariado.

Puedo sumar en:
• Mantenimiento, electricidad y arreglos generales (electricista instalador)
• Tecnología, soporte IT y desarrollo web (desarrollo web full stack)
• Tareas generales y apoyo donde haga falta: aprendo rápido y me adapto fácil

Si te interesa o conocés alguna oportunidad, escribime por WhatsApp: https://wa.me/${profile.whatsappNumber}`;
