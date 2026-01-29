export default function Footer() {
  return (
    <footer className="bg-[#7A1E2D] text-white mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">
              LoveNote<span className="text-[#FADADD]">.AI</span>
            </h3>
            <p className="text-[#FADADD] text-sm">
              Say it better. Feel it deeper.
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-[#FADADD] mb-2">
              Made with ❤️ for heartfelt connections
            </p>
            <p className="text-xs text-[#FADADD]/70">
              © {new Date().getFullYear()} LoveNote.AI. All love reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}