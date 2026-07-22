import Hero from '../components/home/Hero';
import LatestVideos from '../components/home/LatestVideos';
import AIPrompts from '../components/home/AIPrompts';
import AITools from '../components/home/AITools';
import DownloadsPreview from '../components/home/DownloadsPreview';
import Newsletter from '../components/home/Newsletter';

function Home() {
  return (
    <>
      <Hero />
      <LatestVideos />
      <AIPrompts />
      <AITools />
      <DownloadsPreview />
      <Newsletter />
    </>
  );
}

export default Home;
