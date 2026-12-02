import njStateSeal from "@newjersey/njwds/dist/img/nj_state_seal.png";
import type { StaticImageData } from "next/image";

/** Resolves an imported image to its URL string. */
const toSrc = (img: StaticImageData | string): string => (typeof img === "string" ? img : img.src);

/** NJ government banner header with state seal and official site link. */
export const NjHeader = () => (
  <>
    <a className="usa-skipnav" href="#main-content">
      Skip to main content
    </a>
    <section className="nj-banner" aria-label="Official government website" id="nj-header">
      <div className="nj-banner__header">
        <div className="grid-container">
          <div className="nj-banner__inner">
            <div>
              <img src={toSrc(njStateSeal)} className="nj-banner__header-seal" alt="NJ flag" />
            </div>
            <div className="grid-col-fill">
              <a href="https://nj.gov" target="_blank" rel="noopener">
                <span className="usa-sr-only">opens in a new tab.</span>
                Official Site of the State of New Jersey
              </a>
            </div>
            <div className="grid-col-auto">
              <div className="text-white">
                <ul>
                  <li>
                    <a href="https://nj.gov/governor/" target="_blank" rel="noopener">
                      Governor Mikie Sherrill
                    </a>{" "}
                    •{" "}
                    <a href="https://www.nj.gov/governor/admin/ltgovernor/" rel="noopener">
                      Lt. Governor Shirley U. Emehelu
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);
