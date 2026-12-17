import type { ImageMetadata } from 'astro';
import booth from './assets/gitex/moscow-booth.webp';
import conversation from './assets/gitex/booth-conversation.webp';
import display from './assets/gitex/digital-twin-display.webp';
import demonstration from './assets/gitex/booth-demonstration.webp';
import visitor from './assets/gitex/visitor-conversation.webp';
import team from './assets/embraceit/team.webp';
import participants from './assets/embraceit/participants.webp';
import presentation from './assets/embraceit/presentation.webp';

type Translation = Record<'ru' | 'en', string>;

export interface CaseGallery {
  title: Translation;
  photos: (Translation & { image: ImageMetadata })[];
  preserveFraming?: boolean;
}

export const caseGalleries: Record<string, Record<string, CaseGallery>> = {
  'the-invaders': {
    demo: {
      title: { ru: 'Фото с GITEX GLOBAL 2026', en: 'Photos from GITEX GLOBAL 2026' },
      photos: [
        { image: booth, ru: 'Общий вид стенда Москвы', en: 'Wide view of the Moscow booth' },
        { image: conversation, ru: 'Разговор у интерактивного экрана', en: 'Conversation at the interactive display' },
        { image: display, ru: 'Цифровой двойник Москвы на большом экране', en: 'Moscow’s digital twin on the large screen' },
        { image: demonstration, ru: 'Демонстрация у интерактивного стола', en: 'Demonstration at the interactive table' },
        { image: visitor, ru: 'Никита Галкин разговаривает с посетителем стенда', en: 'Nikita Galkin speaking with a booth visitor' },
      ],
    },
  },
  'academic-work': {
    embraceit: {
      title: { ru: 'Фото с презентации кейса МТС Digital', en: 'Photos from the MTS Digital case presentation' },
      preserveFraming: true,
      photos: [
        { image: team, ru: 'Команда EmbraceIT', en: 'The EmbraceIT team' },
        { image: participants, ru: 'Общее фото участников', en: 'Group photo of the participants' },
        { image: presentation, ru: 'Команда представляет EmbraceIT жюри', en: 'The team presents EmbraceIT to the judges' },
      ],
    },
  },
};
