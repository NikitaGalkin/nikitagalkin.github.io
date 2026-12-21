import type { ImageMetadata } from 'astro';
import booth from './assets/gitex/moscow-booth.webp';
import conversation from './assets/gitex/booth-conversation.webp';
import display from './assets/gitex/digital-twin-display.webp';
import demonstration from './assets/gitex/booth-demonstration.webp';
import visitor from './assets/gitex/visitor-conversation.webp';
import team from './assets/embraceit/team.webp';
import participants from './assets/embraceit/participants.webp';
import presentation from './assets/embraceit/presentation.webp';
import levelDescription from './assets/level-designer/01-description.webp';
import imageGeneration from './assets/level-designer/02-image-generation.webp';
import generatedIllustration from './assets/level-designer/03-generated-illustration.webp';
import levelPreview from './assets/level-designer/04-preview.webp';
import levelFeedback from './assets/level-designer/05-feedback.webp';
import sketch from './assets/level-designer/06-2d-sketch.webp';
import terrain from './assets/level-designer/07-3d-unreal.webp';
import corridor from './assets/jroob/01-corridor.webp';
import smoke from './assets/jroob/05-smoke.webp';
import bulletImpacts from './assets/jroob/08-bullet-impacts.webp';
import courtyardExplosion from './assets/jroob/10-courtyard-explosion.webp';
import npcKnockback from './assets/jroob/12-npc-knockback.webp';

type Translation = Record<'ru' | 'en', string>;

export interface CaseGallery {
  title: Translation;
  photos: (Translation & { image: ImageMetadata })[];
  preserveFraming?: boolean | 'native';
  showCaptions?: boolean;
  layout?: 'feature-last';
}

export const caseGalleries: Record<string, Record<string, CaseGallery>> = {
  'out-of-bounds': {
    gameplay: {
      title: { ru: 'Кадры игрового процесса Joyride: Out of Bounds', en: 'Joyride: Out of Bounds gameplay screenshots' },
      preserveFraming: 'native',
      showCaptions: true,
      layout: 'feature-last',
      photos: [
        { image: smoke, ru: 'Взрывы снарядов гранатомёта', en: 'Grenade launcher explosions' },
        { image: bulletImpacts, ru: 'Попадания в сцене с несколькими NPC', en: 'Bullet impacts during an NPC firefight' },
        { image: courtyardExplosion, ru: 'Перестрелка с NPC', en: 'Firefight with NPCs' },
        { image: corridor, ru: 'Рикошеты, вторичные осколки и сквозное пробитие', en: 'Ricochets, secondary fragments and bullet penetration' },
        { image: npcKnockback, ru: 'NPC отлетает от взрыва', en: 'An NPC is knocked back by an explosion' },
      ],
    },
  },
  'international-experience': {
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
  'mts-digital': {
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
  'unreal-dissertation': {
    plugin: {
      title: { ru: 'Работа над эскизом в редакторе', en: 'Creating a sketch in the editor' },
      preserveFraming: true,
      showCaptions: true,
      photos: [
        { image: levelDescription, ru: 'Краткое описание уровня', en: 'Initial level description' },
        { image: imageGeneration, ru: 'Уточнённый запрос для генерации', en: 'Refined prompt for image generation' },
        { image: generatedIllustration, ru: 'Сгенерированный эскиз и варианты доработки', en: 'Generated sketch and refinement options' },
        { image: levelPreview, ru: 'Просмотр выбранного эскиза', en: 'Preview of the selected sketch' },
        { image: levelFeedback, ru: 'Обратная связь по эскизу', en: 'Feedback on the sketch' },
      ],
    },
    result: {
      title: { ru: 'Сравнение 2D-эскиза и 3D-заготовки', en: 'Comparison of the 2D sketch and the 3D terrain' },
      preserveFraming: true,
      showCaptions: true,
      photos: [
        { image: sketch, ru: 'Вход · 2D-эскиз рельефа', en: 'Input · 2D terrain sketch' },
        { image: terrain, ru: 'Выход · 3D-заготовка в Unreal Engine 5', en: 'Output · 3D terrain prototype in Unreal Engine 5' },
      ],
    },
  },
};
