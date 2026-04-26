import EgyptCoat from '../assets/logos/egypt-coat-official.svg';
import SystemLogo from '../assets/logos/egymedchain-logo.svg';
import MinistryMark from '../assets/logos/ministry-health-egypt.jpg';

export default function BrandHeader() {
  return (
    <>
      <div className="republic-mark" aria-label="شعار جمهورية مصر العربية">
        <img src={EgyptCoat} alt="نسر جمهورية مصر العربية" />
      </div>

      <header className="brand-header" aria-label="هوية منظومة إيجي ميد تشين">
        <div className="brand-header__official">
          <img src={MinistryMark} alt="شعار وزارة الصحة والسكان المصرية" />
          <div>
            <span>جمهورية مصر العربية</span>
            <strong>وزارة الصحة والسكان</strong>
          </div>
        </div>

        <div className="brand-header__product">
          <img src={SystemLogo} alt="شعار منظومة إيجي ميد تشين" />
          <div>
            <span>منظومة</span>
            <strong>EgyMedChain</strong>
          </div>
        </div>
      </header>
    </>
  );
}
