import HomeContent from '../components/home/HomeContent';
import JsonLd from '../components/JsonLd';
import { homeStructuredData } from '../lib/structured-data';

export default function Page() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <HomeContent />
    </>
  );
}
