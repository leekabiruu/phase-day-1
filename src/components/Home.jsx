import Header from "./Header";
import Footer from "./Footer";
import Body from "./Body";

function Home() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-[#0D1B2A]">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B2A] via-[#142E45] to-[#0A192F] animate-gradient-slow opacity-90"></div>
      
      {/* Optional subtle overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,255,0.1),transparent_60%)]"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Body />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default Home;
