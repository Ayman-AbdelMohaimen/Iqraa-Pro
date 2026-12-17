import { createFileRoute } from '@tanstack/react-router';
import { CompareDevicesPage } from '../components/compare/CompareDevicesPage';

export const Route = createFileRoute('/{-$locale}/compare')({
  head: ({ params }) => {
    const isEn = params.locale === 'en';
    return {
      meta: [
        {
          title: isEn
            ? 'Compare BOOX E-Ink Devices | Iqraa Platform'
            : 'المقارنة بين الأجهزة | منصة اقرأ',
        },
        {
          name: 'description',
          content: isEn
            ? 'Compare BOOX E-Ink readers and note-taking tablets side-by-side by screen size, display type, RAM, storage, battery, and stylus support.'
            : 'قارن بين أجهزة الحبر الإلكتروني BOOX جنباً إلى جنب من حيث مقاس الشاشة، الدقة، الذاكرة، التخزين، البطارية، ودعم القلم.',
        },
      ],
    };
  },
  component: CompareRouteComponent,
});

function CompareRouteComponent() {
  return <CompareDevicesPage />;
}
