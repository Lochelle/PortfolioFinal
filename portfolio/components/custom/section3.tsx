const Section3 = () => {
  return (
    <div className="flex flex-col md:py-32 md:px-64 px-6">
      <div className="flex flex-col md:gap-x-16 gap-y-16 w-full md:items-center items-start justify-center cont">
        <div className="flex flex-col md:gap-y-4 gap-y-2 md:items-center items-start">
          <p className="font-ibm-mono text-black/50 tracking-tighter control">
            <span className="md:text-5xl text-3xl text-brand">03</span> / WORKS
          </p>
          <div className="flex flex-col md:text-center md:gap-y-8 gap-y-2 md:w-[720px]">
            <div className="leading-none md:text-[56px] text-5xl">
              <h1 className="font-space-grotesk font-semibold leading-none text">
                Things I've <span className="text-brand">Worked</span> On
              </h1>
            </div>
            <div className="flex flex-col gap-y-4">
              <p className="text">
                A collection of projects I've worked on throughout my
                development journey. From contributing to existing applications
                to building ideas from scratch, each one has given me the
                opportunity to learn, experiment, and improve my skills.
              </p>
            </div>
          </div>
          <div className="flex flex-row gap-x-2 mt-4 md:mt-1">
            <a
              href="/works"
              className="bg-transparent border border-brand text-brand hover:bg-brand/75 rounded-md shadow-lg drop-shadow-lg px-8 py-2 hover:text-white text"
            >
              Explore My Works
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section3;
