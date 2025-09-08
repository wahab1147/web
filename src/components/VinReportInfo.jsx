export default function VinReportInfo() {
  const features = [
    {
      index: "01",
      title: "Accident History",
      description: "Comprehensive collision and damage reports from insurance companies, police reports, and repair facilities nationwide including severity assessments."
    },
    {
      index: "02", 
      title: "Title and Registration Status",
      description: "Complete ownership history including liens, salvage titles, flood damage, lemon history, and registration transfers across all 50 states."
    },
    {
      index: "03",
      title: "Odometer Verification", 
      description: "Mileage accuracy verification through DMV records, inspection stations, and service history to detect rollbacks and inconsistencies."
    },
    {
      index: "04",
      title: "Service and Maintenance Records",
      description: "Detailed maintenance history from authorized dealers, service centers, and repair shops to verify proper care and identify potential issues."
    }
  ];

  return (
    <div className="py-20 bg-[#121212]">
      <div className="max-w-[1280px] mx-auto px-[6%] md:px-6">
        {/* Main container - rounded dark card */}
        <div className="bg-[#111113] rounded-[24px] p-8 md:p-12 lg:p-16">
          {/* Desktop: Two-column layout, Mobile: Single column */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Left rail - 25% width on desktop */}
            <div className="lg:col-span-1">
              {/* Navigation breadcrumb */}
              <div className="flex items-center mb-8 lg:mb-16">
                <div className="w-1 h-1 bg-[#5C5C5C] rounded-full mr-3"></div>
                <span className="font-poppins font-medium text-white text-base tracking-[0.1em]">
                  VIN Report
                </span>
              </div>

              {/* Large statistic */}
              <div className="lg:mt-auto">
                <div className="font-poppins font-bold text-[64px] lg:text-[96px] leading-[0.85] text-white mb-4">
                  99%
                </div>
                <p className="font-poppins font-normal text-base text-[#BDBDBD] leading-[1.6] max-w-[260px]">
                  Accuracy rate based on official DMV and insurance company data sources nationwide
                </p>
              </div>
            </div>

            {/* Main content column - 75% width on desktop */}
            <div className="lg:col-span-3">
              {/* Hero heading */}
              <h2 className="font-poppins font-medium text-[36px] lg:text-[48px] xl:text-[56px] leading-[1.05] text-white mb-12 lg:mb-16 max-w-[820px]">
                Comprehensive vehicle history reports with critical information you need
              </h2>

              {/* Features grid - 2x2 on desktop, single column on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                {features.map((feature, index) => (
                  <div key={index} className="mb-12">
                    {/* Feature index */}
                    <div className="font-poppins font-medium text-sm text-[#BDBDBD] tracking-[0.05em] mb-2">
                      ({feature.index})
                    </div>

                    {/* Divider line */}
                    <div
                      className="w-full h-[1px] bg-[#333333] mb-6"
                      aria-hidden="true"
                    ></div>

                    {/* Feature title */}
                    <h3 className="font-poppins font-medium text-xl text-white mb-4">
                      {feature.title}
                    </h3>

                    {/* Feature description */}
                    <p className="font-poppins font-normal text-base text-[#BDBDBD] leading-[1.5]">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Additional info section */}
              <div className="mt-12 pt-8 border-t border-[#333333]">
                <h3 className="font-poppins font-medium text-xl text-white mb-4">
                  Data Sources Include:
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-[#BDBDBD] text-sm">DMV Records</div>
                  <div className="text-[#BDBDBD] text-sm">Insurance Companies</div>
                  <div className="text-[#BDBDBD] text-sm">Repair Facilities</div>
                  <div className="text-[#BDBDBD] text-sm">Auction Houses</div>
                  <div className="text-[#BDBDBD] text-sm">Police Reports</div>
                  <div className="text-[#BDBDBD] text-sm">Fire Departments</div>
                  <div className="text-[#BDBDBD] text-sm">Flood Databases</div>
                  <div className="text-[#BDBDBD] text-sm">Lemon Registries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}