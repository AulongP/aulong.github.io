import SearchHeader from "@/components/SearchHeader";
import SearchTabs from "@/components/SearchTabs";
import SearchResult from "@/components/SearchResult";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import InfoPanel from "@/components/InfoPanel";

const Index = () => {
  const searchResults = [
    {
      title: "Causes of World War I - HISTORY",
      url: "https://www.history.com/topics/world-war-i/world-war-i-history",
      description: "The immediate cause of World War I that made the aforementioned items come into play was the assassination of Archduke Franz Ferdinand. Tensions had been building throughout Europe for decades, particularly through militarism, alliances, imperialism, and nationalism."
    },
    {
      title: "World War I - Wikipedia",
      url: "https://en.wikipedia.org/wiki/World_War_I",
      description: "World War I, also known as the First World War or the Great War, was a global conflict between two coalitions: the Allies and the Central Powers. Fighting took place mainly in Europe and the Middle East, as well as in parts of Africa and the Asia-Pacific. The war lasted from 1914 to 1918."
    },
    {
      title: "Trench Warfare in World War I | Imperial War Museums",
      url: "https://www.iwm.org.uk/history/what-was-trench-warfare-like-in-world-war-one",
      description: "Trench warfare became a defining feature of World War I. Soldiers dug deep trenches into the ground to protect themselves from enemy fire. The space between opposing trenches, known as 'no man's land', was extremely dangerous. Life in the trenches was harsh, with soldiers facing disease, rats, and constant danger."
    },
    {
      title: "The Main Causes of World War I - ThoughtCo",
      url: "https://www.thoughtco.com/causes-that-led-to-world-war-i-105515",
      description: "World War I began in 1914 after the assassination of Archduke Franz Ferdinand. The four main causes were militarism, alliances, imperialism and nationalism. European nations had been building up their militaries and forming complex alliances that would draw multiple countries into conflict."
    },
    {
      title: "Life in the Trenches of World War I - National Geographic",
      url: "https://www.nationalgeographic.com/history/article/world-war-one-trench-warfare",
      description: "Trench systems were complex networks of defensive positions. Front-line trenches faced the enemy, with support and reserve trenches behind. Soldiers rotated between these positions. Conditions were terrible - mud, water, disease, and the constant threat of attack. New weapons like poison gas made trenches even more deadly."
    },
    {
      title: "World War 1: Trench Warfare - BBC Bitesize",
      url: "https://www.bbc.co.uk/bitesize/guides/zsjnb9q/revision/1",
      description: "Trench warfare was used extensively on the Western Front during World War I. Both sides dug elaborate trench systems protected by barbed wire. The strategic stalemate that resulted led to horrific casualties with little territorial gain. New tactics and weapons were developed to try to break the deadlock."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SearchHeader />
      <SearchTabs />
      
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <main className="flex-1 max-w-3xl">
            <div className="text-sm text-muted-foreground mb-4">
              About 45,600,000 results (0.52 seconds)
            </div>
            
            {searchResults.map((result, index) => (
              <SearchResult
                key={index}
                title={result.title}
                url={result.url}
                description={result.description}
              />
            ))}

            <PeopleAlsoAsk />
          </main>

          {/* Sidebar */}
          <aside className="lg:w-96 lg:sticky lg:top-24 lg:h-fit">
            <InfoPanel />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Index;
